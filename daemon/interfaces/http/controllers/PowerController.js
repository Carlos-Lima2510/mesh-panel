class PowerController {
  constructor({ laboratorioService }) {
    this.service = laboratorioService;
  }

  async wake(req, res) {
    try {
      const nodeId = req.body && req.body.node_id;
      if (!nodeId) {
        return res.error('Falta el node_id del host a despertar.', 400);
      }

      const resultado = await this.service.ejecutarAccion(nodeId, 'WAKE_ON_LAN');
      const exito = Boolean(resultado && resultado.success);

      return res.json({ success: exito, resultado }, exito ? 200 : 400);
    } catch (err) {
      return res.error(err.message || 'Error al emitir Wake-on-LAN.', 500);
    }
  }

  async powerOff(req, res) {
    try {
      const body = req.body || {};
      const nodeIds = Array.isArray(body.node_ids)
        ? body.node_ids.filter(Boolean)
        : (body.node_id ? [body.node_id] : []);

      if (nodeIds.length === 0) {
        return res.error('Falta el node_id (o node_ids) del host a apagar.', 400);
      }

      if (nodeIds.length === 1 && !Array.isArray(body.node_ids)) {
        const resultado = await this.service.ejecutarAccion(nodeIds[0], 'POWER_OFF');
        const exito = Boolean(resultado && resultado.success);
        return res.json({
          success: exito,
          error: exito ? undefined : (resultado && resultado.salida),
          resultado
        }, exito ? 200 : 400);
      }

      const resultados = [];
      for (const id of nodeIds) {
        const r = await this.service.ejecutarAccion(id, 'POWER_OFF');
        resultados.push({ node_id: id, ...r });
      }
      const exitosos = resultados.filter(r => r.success).length;
      const todosExitosos = exitosos === resultados.length;

      return res.json({
        success: exitosos > 0,
        total: resultados.length,
        exitosos,
        fallidos: resultados.length - exitosos,
        resultados,
        error: exitosos === 0 ? (resultados[0]?.salida || 'No se pudo apagar ningún puesto.') : undefined
      }, todosExitosos || exitosos > 0 ? 200 : 400);
    } catch (err) {
      return res.error(err.message || 'Error al enviar orden de apagado remoto.', 500);
    }
  }
}

module.exports = PowerController;
