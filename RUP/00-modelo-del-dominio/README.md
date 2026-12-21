<div align=right>

|[![](https://img.shields.io/badge/-Inicio-003366?style=flat&logo=github&logoColor=white)](/README.md) [![](https://img.shields.io/badge/-RUP-003366?style=flat&logo=Elsevier&logoColor=white)](/RUP/README.md) [![](https://img.shields.io/badge/-Modelo_del_dominio-003366?style=flat&logo=diagramsdotnet&logoColor=white)](/RUP/00-modelo-del-dominio/README.md) [![](https://img.shields.io/badge/-Requisitos-003366?style=flat&logo=crewunited&logoColor=white)](/RUP/01-requisitos/README.md) [![](https://img.shields.io/badge/-Detalle_Casos_de_Uso-003366?style=flat&logo=buffer&logoColor=white)](/RUP/01-requisitos/01-detalle-casos-uso/README.md) [![](https://img.shields.io/badge/-Matriz_Documental-003366?style=flat&logo=gitbook&logoColor=white)](/docs/matriz-documental-general.md) [![](https://img.shields.io/badge/-Decisiones_ADR-003366?style=flat&logo=gitbook&logoColor=white)](/docs/adr/README.md)
|-:

</div>

# OpSys - Modelo del dominio

## Información del artefacto
* **Proyecto:** OpSys - Plataforma de Supervisión y Configuración de un Laboratorio Docente Compartido 
* **Fase RUP:** Inicio (Inception)
* **Versión:** 1.1
* **Fecha:** 2026-11-10
* **Autor:** Equipo de desarrollo

---

## 1. Diagrama de Clases

Modela las entidades conceptuales del laboratorio docente, asegurando puestos físicos fijos, desacoplamiento de red en desconexión y navegación transitiva `Laboratorio -> Puesto -> Host`.

<div align="center">
  <img src="../../images/00-modelo-del-dominio/diagrama-clases.svg" alt="Diagrama de Clases" />
  <p><em>Fuente: <a href="diagrama-clases.puml">diagrama-clases.puml</a></em></p>
</div>

---

## 2. Diagrama de Objetos

Instancia canónica que valida el modelo reflejando la coexistencia de ambos switches (docente y prácticas), puestos asignados y valores representativos de los atributos del sistema.

<div align="center">
  <img src="../../images/00-modelo-del-dominio/diagrama-objetos.svg" alt="Diagrama de Objetos" />
  <p><em>Fuente: <a href="diagrama-objetos.puml">diagrama-objetos.puml</a></em></p>
</div>

---

## 3. Diagrama de Estados del Host

Modela el ciclo de vida operacional y telemático del equipo informático (`STANDBY`, `OPERATIVO`, `FALLO_LOGICO`, `DESCONECTADO`), estructurado bajo el superestado `Conectado a Red de la Universidad` para evitar solapamiento de transiciones físicas y lógicas. El apagado remoto (`apagarPuesto()`) se ejecuta mediante **MeshAgent** y solo está disponible en `OPERATIVO`; en `STANDBY`, `FALLO_LOGICO` y `DESCONECTADO` no puede activarse.

<div align="center">
  <img src="../../images/00-modelo-del-dominio/diagrama-estados/diagrama-estados-host.svg" alt="Diagrama de Estados del Host" />
  <p><em>Fuente: <a href="diagrama-estados/diagrama-estados-host.puml">diagrama-estados/diagrama-estados-host.puml</a></em></p>
</div>

---

## 4. Diagrama de Estados del Laboratorio

Modela la alternancia del contexto operativo del aula entre sesión ordinaria (`EN_CLASE`) y sesión de redes en switch secundario (`EN_PRACTICA`), incluyendo la gestión de alcances para escenarios de aula completa o aulas híbridas delimitadas por el pasillo central (`PRACTICA_TOTAL`, `PRACTICA_HILERA_IZQUIERDA`, `PRACTICA_HILERA_DERECHA`).

<div align="center">
  <img src="../../images/00-modelo-del-dominio/diagrama-estados/diagrama-estados-laboratorio.svg" alt="Diagrama de Estados del Laboratorio" />
  <p><em>Fuente: <a href="diagrama-estados/diagrama-estados-laboratorio.puml">diagrama-estados/diagrama-estados-laboratorio.puml</a></em></p>
</div>

---

## 5. Decisiones Arquitectónicas y de Dominio (ADR)

* **[ADR-001: Justificación y Acotamiento de Acciones, Trazabilidad y Rol Administrador](../../docs/adr/ADR-001-acotamiento-acciones-trazabilidad.md)**: Justificación del acotamiento del rol Administrador, la retirada de la clase Acción y el patrón transaccional alternativo para auditoría.
* **[ADR-002: Acotamiento de Control de Energía (WoL vs. Apagado), Realidad Hardware Dell y Justificación Científica](../../docs/adr/ADR-002-acotamiento-control-energia-hardware.md)**: Justificación técnico-científica de que el apagado remoto solo sea posible vía MeshAgent en estado `OPERATIVO`, por limitación física de hardware Dell OptiPlex (sin Intel AMT), asimetría de red y bifurcación de encendido.
* **[ADR-003: Arquitectura de Remediación de Red y GPO Startup](../../docs/adr/ADR-003-arquitectura-remediacion-gpo-exclusion-switch.md)**: *(Parcialmente superado por ADR-004 en lo relativo al Switch)* Justificación de la inviabilidad de remediación remota bajo demanda por destino compartido (*fate sharing*) y adopción del script de inicio GPO con remediación DHCP directa e incondicional en cada reinicio.
* **[ADR-004: Inclusión de la Entidad Switch, Disposición Espacial de Puestos en Cuadrícula y Aulas Híbridas](../../docs/adr/ADR-004-inclusion-switch-asignacion-distribuciones.md)**: Justificación de la inclusión de la entidad `Switch` con responsabilidades de capacidad y no-colisión, soporte para aulas híbridas (subgrupos en red docente y aislada simultáneamente) y modelado espacial directo en `Puesto` (`fila`, `columna`, pasillo central) aplicando YAGNI para descartar entidades intermedias.
* **[Matriz Documental General del Proyecto](../../docs/matriz-documental-general.md)**: Marco general de revisión sistemática y base documental de literatura técnica (2016-2026).
  * **[Matriz Específica: Control de Energía y Apagado](../../docs/matrices-documentales/matriz-referencias-apagado.md)**: Evaluación sistemática de literatura sobre mecanismos de control energético con agente, fuera de banda y sin agente.
  * **[Matriz Específica: Plataforma Microsoft y Windows Internals](../../docs/matrices-documentales/matriz-referencias-plataforma-microsoft.md)**: Evaluación de diagnósticos DHCP y comportamiento de WoL / Fast Startup en Windows 10/11.
  * **[Dossier Técnico: Plataforma Microsoft Learn](../../docs/doc/DOC-01-microsoft-windows-internals-dhcp-wol.md)**: Análisis técnico exhaustivo de eventos del sistema, comandos PowerShell y gestión de energía NDIS.

---

## 6. Flujo de Autorreparación de Red al Arranque (GPO Startup)

Complementa al autómata del `Host` y materializa la remediación DHCP directa e incondicional en cada inicio o reinicio definida en **[ADR-003](../../docs/adr/ADR-003-arquitectura-remediacion-gpo-exclusion-switch.md)** mediante el script **[gpo-remediacion-red.ps1](../../scripts/gpo-remediacion-red.ps1)** (ejecutado al arranque bajo `NT AUTHORITY\SYSTEM` sin comprobaciones preventivas de enlace ni conservación de estado):

```mermaid
flowchart TD
    A["Inicio o reinicio del ordenador (GPO Startup bajo SYSTEM antes de iniciar sesión)"] --> B["Detecta la tarjeta Ethernet física real (incluyendo ocultas o deshabilitadas, sin comprobar si hay cable)"]
    B --> C{"¿Estaba deshabilitada la tarjeta en Windows?"}

    C -- "Sí" --> D["La vuelve a habilitar y espera 1,5 s a que levante el controlador"]
    C -- "No" --> E["Fuerza IPv4, puerta de enlace y DNS en modo automático (DHCP)"]
    D --> E

    E --> F["Recicla el adaptador de red (disable / enable) para limpiar estado y renegociar"]
    F --> G{"Resultado según el cable físico"}

    G -- "Conectado a red universitaria" --> H1["Obtiene concesión DHCP universitaria -> Equipo listo para clase (OPERATIVO)"]
    G -- "Conectado a red aislada de prácticas" --> H2["Queda sin IP estática residual y en modo automático -> Listo para nueva práctica"]
    G -- "Sin cable conectado" --> H3["Interfaz ya saneada en DHCP -> Tomará IP automáticamente al enchufar el cable"]

    F -. "Si ocurre un fallo inesperado" .-> I["Salvaguarda finally: garantiza que la tarjeta quede habilitada (preserva WoL S5 y SNMP) sin bloquear el arranque"]
```
