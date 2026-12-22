const { execFile } = require('child_process');

let WebSocketLib = null;
try {
  WebSocketLib = require('ws');
} catch (_) {
  WebSocketLib = null;
}

class MeshCentralAdapter {
  constructor({ url, user, pass }) {
    this.url = url;
    this.user = user;
    this.pass = pass;

    this.ws = null;
    this.wsReady = false;
    this.connectPromise = null;
    this.reconnectTimer = null;
    this.closing = false;

    this.meshesMap = new Map();
    this.pendingRequests = new Map();
    this.reqSeq = 0;
    this.listenersEventoNodo = [];
  }

  _buildControlWsUrl() {
    if (!this.url) return '';
    const trimmed = this.url.replace(/\/+$/, '');
    if (trimmed.endsWith('/control.ashx')) return trimmed;
    return `${trimmed}/control.ashx`;
  }

  _buildAuthHeader() {
    const u = Buffer.from(String(this.user || '')).toString('base64');
    const p = Buffer.from(String(this.pass || '')).toString('base64');
    return `${u},${p}`;
  }

  onEventoNodo(listener) {
    if (typeof listener === 'function') {
      this.listenersEventoNodo.push(listener);
    }
  }

  iniciarConexionPersistente() {
    if (!WebSocketLib || !this.url) return;
    this._asegurarWebSocket().catch(err => {
      console.warn('[!] [MeshCentralAdapter] Aviso conexión inicial WS:', err.message);
    });
  }

  cerrar() {
    this.closing = true;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.ws) {
      try { this.ws.close(); } catch (_) {}
      this.ws = null;
    }
    this.wsReady = false;
  }

  _programarReconexion() {
    if (this.closing || this.reconnectTimer || !WebSocketLib || !this.url) return;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this._asegurarWebSocket().catch(() => {});
    }, 2000);
  }

  _asegurarWebSocket() {
    if (!WebSocketLib || !this.url) {
      return Promise.reject(new Error('WebSocket (ws) no disponible.'));
    }
    if (this.ws && this.wsReady && this.ws.readyState === WebSocketLib.OPEN) {
      return Promise.resolve(this.ws);
    }
    if (this.connectPromise) {
      return this.connectPromise;
    }

    const wsUrl = this._buildControlWsUrl();
    this.connectPromise = new Promise((resolve, reject) => {
      let settled = false;
      const ws = new WebSocketLib(wsUrl, {
        rejectUnauthorized: false,
        headers: {
          'x-meshauth': this._buildAuthHeader()
        },
        handshakeTimeout: 5000
      });

      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          this.connectPromise = null;
          try { ws.terminate(); } catch (_) {}
          reject(new Error(`Timeout conectando WebSocket a ${wsUrl}`));
        }
      }, 5500);

      ws.on('open', () => {
        clearTimeout(timer);
        this.ws = ws;
        this.wsReady = true;
        this.connectPromise = null;
        // Pre-cargar mapa de grupos (meshes) al conectar
        try {
          ws.send(JSON.stringify({ action: 'meshes' }));
        } catch (_) {}
        if (!settled) {
          settled = true;
          console.log(`[+] [MeshCentralAdapter] Canal WebSocket persistente activo (${wsUrl}).`);
          resolve(ws);
        }
      });

      ws.on('message', (raw) => {
        this._procesarMensajeWs(raw);
      });

      ws.on('error', (err) => {
        clearTimeout(timer);
        if (!settled) {
          settled = true;
          this.connectPromise = null;
          reject(err);
        }
      });

      ws.on('close', () => {
        clearTimeout(timer);
        this.wsReady = false;
        this.ws = null;
        this.connectPromise = null;
        for (const [, pending] of this.pendingRequests.entries()) {
          clearTimeout(pending.timer);
          pending.reject(new Error('Canal WebSocket con MeshCentral cerrado.'));
        }
        this.pendingRequests.clear();
        if (!settled) {
          settled = true;
          reject(new Error('Conexión WebSocket cerrada antes de abrir.'));
        }
        this._programarReconexion();
      });
    });

    return this.connectPromise;
  }

  _procesarMensajeWs(raw) {
    let data = null;
    try {
      data = JSON.parse(Buffer.isBuffer(raw) ? raw.toString('utf8') : String(raw));
    } catch (_) {
      return;
    }
    if (!data || typeof data !== 'object') return;

    if (data.action === 'meshes' && Array.isArray(data.meshes)) {
      this.meshesMap.clear();
      for (const m of data.meshes) {
        if (m && m._id) {
          this.meshesMap.set(m._id, m);
        }
      }
    }

    if (data.responseid && this.pendingRequests.has(data.responseid)) {
      // Ignorar eco secundario de runcommands si no trae resultado
      const pending = this.pendingRequests.get(data.responseid);
      if (pending.expectedAction && data.action !== pending.expectedAction) {
        return;
      }
      clearTimeout(pending.timer);
      this.pendingRequests.delete(data.responseid);
      pending.resolve(data);
      return;
    }

    // Eventos push en tiempo real desde MeshCentral (conexión/desconexión instantánea de MeshAgent)
    if (data.action === 'event' && data.event) {
      const ev = data.event;
      const accionesRelevantes = new Set([
        'nodeconnect',
        'changenode',
        'addnode',
        'removenode',
        'wakedevices',
        'poweraction'
      ]);
      if (ev.etype === 'node' || accionesRelevantes.has(ev.action)) {
        for (const fn of this.listenersEventoNodo) {
          try { fn(ev); } catch (_) {}
        }
      }
    }
  }

  async _enviarSolicitudWs(payload, { expectedAction = null, timeoutMs = 5000 } = {}) {
    const ws = await this._asegurarWebSocket();
    const responseId = `opsys_${++this.reqSeq}_${Date.now()}`;
    const msg = { ...payload, responseid: responseId };

    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pendingRequests.delete(responseId);
        reject(new Error(`Timeout esperando respuesta '${expectedAction || payload.action}' de MeshCentral.`));
      }, timeoutMs);

      this.pendingRequests.set(responseId, {
        resolve,
        reject,
        timer,
        expectedAction
      });

      try {
        ws.send(JSON.stringify(msg));
      } catch (err) {
        clearTimeout(timer);
        this.pendingRequests.delete(responseId);
        reject(err);
      }
    });
  }

  async listarDispositivos() {
    if (WebSocketLib && this.url) {
      try {
        const ws = await this._asegurarWebSocket();
        if (this.meshesMap.size === 0) {
          try { ws.send(JSON.stringify({ action: 'meshes' })); } catch (_) {}
        }
        const data = await this._enviarSolicitudWs(
          { action: 'nodes' },
          { expectedAction: 'nodes', timeoutMs: 5000 }
        );

        if (data && data.nodes && typeof data.nodes === 'object') {
          const lista = [];
          for (const [meshId, devicesInMesh] of Object.entries(data.nodes)) {
            if (!Array.isArray(devicesInMesh)) continue;
            const meshInfo = this.meshesMap.get(meshId);
            for (const dev of devicesInMesh) {
              const copia = { ...dev, meshid: meshId };
              if (meshInfo && meshInfo.name) {
                copia.groupname = meshInfo.name;
              }
              lista.push(copia);
            }
          }
          return lista;
        }
      } catch (wsErr) {
        console.warn('[!] [MeshCentralAdapter] Fallback a CLI en listarDispositivos:', wsErr.message);
      }
    }

    return this._listarDispositivosCli();
  }

  _listarDispositivosCli() {
    return new Promise((resolve, reject) => {
      const args = [
        'listdevices',
        '--url', this.url,
        '--loginuser', this.user,
        '--loginpass', this.pass,
        '--json',
        '--ignore-cert'
      ];

      execFile('meshctrl', args, { timeout: 10000 }, (error, stdout, stderr) => {
        if (error) {
          console.error('[!] [MeshCentralAdapter] Error al ejecutar comando:', error.message);
          if (stderr) console.error('[!] [MeshCentralAdapter] stderr:', stderr);
          return reject(error);
        }

        try {
          const datos = JSON.parse(stdout);
          resolve(Array.isArray(datos) ? datos : []);
        } catch (err) {
          console.error('[!] [MeshCentralAdapter] Salida no válida como JSON:', stdout);
          reject(err);
        }
      });
    });
  }

  async despertarDispositivo(nodeId) {
    if (WebSocketLib && this.url) {
      try {
        const resp = await this._enviarSolicitudWs(
          { action: 'wakedevices', nodeids: [nodeId] },
          { expectedAction: 'wakedevices', timeoutMs: 4000 }
        );
        const salida = (resp && resp.result) ? String(resp.result) : 'OK';
        const esError = salida.toLowerCase().includes('invalid') || salida.toLowerCase().includes('error');
        return { success: !esError, salida };
      } catch (wsErr) {
        console.warn('[!] [MeshCentralAdapter] Fallback a CLI en WoL:', wsErr.message);
      }
    }

    return new Promise((resolve, reject) => {
      const args = [
        'devicepower',
        '--url', this.url,
        '--loginuser', this.user,
        '--loginpass', this.pass,
        '--wake',
        '--id', nodeId,
        '--ignore-cert'
      ];

      execFile('meshctrl', args, { timeout: 10000 }, (error, stdout) => {
        if (error) return reject(error);
        const salida = stdout ? stdout.trim() : '';
        const esError = salida.toLowerCase().includes('invalid') || salida.toLowerCase().includes('error');
        resolve({ success: !esError, salida });
      });
    });
  }

  async apagarDispositivo(nodeId, { esLinux = false } = {}) {
    const cmdInmediato = esLinux
      ? '(sleep 1 && (systemctl poweroff -i || poweroff -f || shutdown -h now)) >/dev/null 2>&1 & (systemctl stop meshagent || service meshagent stop || true)'
      : 'shutdown.exe /s /f /t 1 & net stop "Mesh Agent" /y';

    if (WebSocketLib && this.url) {
      try {
        console.log(`[*] [MeshCentralAdapter] Enviando apagado inmediato (${cmdInmediato}) vía WS a ${nodeId}...`);
        const resp = await this._enviarSolicitudWs(
          {
            action: 'runcommands',
            nodeids: [nodeId],
            type: 0,
            cmds: cmdInmediato,
            runAsUser: 0,
            reply: false
          },
          { expectedAction: 'runcommands', timeoutMs: 4000 }
        );
        const salida = (resp && resp.result) ? String(resp.result) : 'OK';
        const esError = salida.toLowerCase().includes('invalid') ||
          salida.toLowerCase().includes('access denied') ||
          salida.toLowerCase().includes('error');
        if (!esError) {
          console.log(`[+] [MeshCentralAdapter] Orden de apagado inmediato entregada en tiempo real: ${salida}`);
          return { success: true, salida };
        }
      } catch (wsErr) {
        console.warn('[!] [MeshCentralAdapter] Fallback a CLI en apagarDispositivo:', wsErr.message);
      }
    }

    return new Promise((resolve, reject) => {
      const args = [
        'runcommand',
        '--url', this.url,
        '--loginuser', this.user,
        '--loginpass', this.pass,
        '--id', nodeId,
        '--run', cmdInmediato,
        '--ignore-cert'
      ];

      execFile('meshctrl', args, { timeout: 10000 }, (error, stdout) => {
        if (error) return reject(error);
        const salida = stdout ? stdout.trim() : '';
        const esError = salida.toLowerCase().includes('invalid') || salida.toLowerCase().includes('error');
        resolve({ success: !esError, salida });
      });
    });
  }
}

module.exports = MeshCentralAdapter;
