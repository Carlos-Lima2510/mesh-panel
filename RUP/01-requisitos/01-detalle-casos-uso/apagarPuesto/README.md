<div align=right>

|[![](https://img.shields.io/badge/-Inicio-003366?style=flat&logo=github&logoColor=white)](/README.md) [![](https://img.shields.io/badge/-Requisitos-003366?style=flat&logo=crewunited&logoColor=white)](/RUP/01-requisitos/README.md) [![](https://img.shields.io/badge/-Diagrama_de_Contexto-003366?style=flat&logo=diagramsdotnet&logoColor=white)](/RUP/01-requisitos/00-actores-casos-uso/README.md#2-diagrama-de-contexto) [![](https://img.shields.io/badge/-Detalle_Casos_de_Uso-003366?style=flat&logo=buffer&logoColor=white)](/RUP/01-requisitos/01-detalle-casos-uso/README.md)
|-:

</div>

# OpSys > apagarPuesto()

### Especificación

<div align="center">
  <img src="../../../../images/01-requisitos/01-detalle-casos-uso/apagarPuesto/especificacion.svg" alt="Especificación apagarPuesto" />
  <p><em>Código fuente: <a href="especificacion.puml">especificacion.puml</a></em></p>
</div>

### Prototipo (Wireframe)

<div align="center">
  <img src="../../../../images/01-requisitos/01-detalle-casos-uso/apagarPuesto/wireframes.svg" alt="Wireframe apagarPuesto" />
  <p><em>Código fuente: <a href="wireframes.puml">wireframes.puml</a></em></p>
</div>

## Información del caso de uso

| Atributo | Valor |
| :--- | :--- |
| **Actor** | Administrador / Profesor |
| **Objetivo** | Apagar remotamente uno o varios puestos de trabajo que se encuentren encendidos y con sesión de agente activa (`OPERATIVO`), desde la cuadrícula general o desde la ficha de detalle del puesto, previa confirmación del operador |
| **Tipo** | Primario, esencial |
| **Nivel** | Objetivo de usuario (User-Goal Level) |

### Descripción del caso de uso

El caso de uso permite al operador (`Administrador` o `Profesor`) ordenar el apagado remoto *in-band* de puestos en funcionamiento mediante el agente del sistema operativo (`MeshAgent`), respetando la restricción física documentada en **[ADR-002](../../../../docs/adr/ADR-002-acotamiento-control-energia-hardware.md)** (los Dell OptiPlex SKU 631-ADPL carecen de Intel AMT, por lo que no existe apagado fuera de banda):

1. **Modalidades de invocación y habilitación contextual:**
   * **Desde la cuadrícula general (`SISTEMA_DISPONIBLE`) de forma individual:** El operador solicita el apagado mediante el botón compacto `[ 🛑 ]` en la tarjeta de un puesto en estado `🟢 OPERATIVO` (permanece atenuado y deshabilitado en `⚫ STANDBY`, `🟡 FALLO_LOGICO` / `RED_AISLADA` y `🟠 DESCONECTADO`).
   * **Desde la cuadrícula general (`SISTEMA_DISPONIBLE`) en bloque:** El operador selecciona previamente una o varias tarjetas y solicita `[ 🛑 Apagar ]` en la barra superior para actuar sobre los puestos `🟢 OPERATIVO` incluidos en la selección.
   * **Desde la ficha técnica (`PUESTO_ABIERTO`):** El operador solicita `[ 🛑 Apagar ]` en el pie del detalle del puesto (habilitado únicamente cuando el puesto está en estado `🟢 OPERATIVO`).

2. **Flujo Principal (Puesto Operativo y confirmación aceptada):**
   * El operador solicita apagar un puesto o una selección de puestos.
   * El sistema verifica que existen puestos en estado `OPERATIVO` y presenta el diálogo de confirmación de apagado remoto con la relación de puestos afectados, permitiendo solicitar confirmar o cancelar el apagado.
   * El operador solicita confirmar apagado.
   * El sistema remite la orden al puesto operativo, presenta confirmación de orden enviada y, al desconectarse el agente manteniendo el enlace físico, presenta el puesto actualizado en estado `⚫ STANDBY`.

3. **Flujos Alternativos y Excepcionales:**
   * **Puesto no Operativo o sin puestos Operativos seleccionados:** Si el puesto se encuentra en `STANDBY`, `FALLO_LOGICO`, `RED_AISLADA` o `DESCONECTADO` (sin agente alcanzable por *fate sharing*), o si la selección en bloque no contiene ningún puesto `OPERATIVO`, el sistema presenta un aviso indicando que el apagado remoto solo está disponible en estado `OPERATIVO`.
   * **Cancelación de la operación:** Si en el diálogo de confirmación el operador solicita cancelar apagado, el sistema retorna al contexto de origen manteniendo todos los puestos sin cambios.
   * **Pérdida de comunicación o fallo:** Si falla la comunicación al remitir la orden de apagado, el sistema presenta un mensaje de error y mantiene el estado previo sin cambios.

### Conversación detallada

#### Flujo principal (Puesto Operativo y confirmación aceptada)

| Actor | Acción | Sistema | Respuesta |
| :--- | :--- | :--- | :--- |
| **Administrador** | solicita apagar puesto o selección de puestos |||
|| **Sistema** | presenta | • diálogo de confirmación de apagado remoto<br>• relación de puestos Operativos afectados |
|| **Sistema** | permite solicitar | • confirmar apagado<br>• cancelar apagado |
| **Administrador** | solicita confirmar apagado |||
|| **Sistema** | presenta | • confirmación de orden de apagado remoto enviada<br>• puesto actualizado en estado Standby al completarse el apagado |

#### Flujo alternativo 1 (Puesto no Operativo o sin puestos Operativos seleccionados)

| Actor | Acción | Sistema | Respuesta |
| :--- | :--- | :--- | :--- |
| **Administrador** | solicita apagar puesto o selección de puestos |||
|| **Sistema** | presenta | • aviso indicando que el apagado remoto solo está disponible en puestos en estado Operativo |

#### Flujo alternativo 2 (Cancelación de la operación)

| Actor | Acción | Sistema | Respuesta |
| :--- | :--- | :--- | :--- |
| **Administrador** | solicita cancelar apagado |||
|| **Sistema** | presenta | • pantalla de origen manteniendo los puestos sin cambios |

#### Flujo alternativo 3 (Fallo de comunicación al emitir la orden)

| Actor | Acción | Sistema | Respuesta |
| :--- | :--- | :--- | :--- |
| **Administrador** | solicita confirmar apagado |||
|| **Sistema** | presenta | • mensaje de error en el apagado remoto |

### Precondiciones
* El `Administrador` o el `Profesor` ha iniciado sesión en el sistema (`SISTEMA_DISPONIBLE` o `PUESTO_ABIERTO`).
* El puesto físico aloja un `Host` y se encuentra en estado `OPERATIVO` (enlace físico activo y sesión de agente en línea).

### Postcondiciones
* Se emite la orden de apagado remoto al sistema operativo del puesto a través del agente.
* Al completarse el apagado y mantenerse el enlace físico PHY en reposo $S5$, el puesto transiciona a estado `STANDBY`.

### Referencias
* **Diagramas de contexto (Admin y Profesor):**
  * `SISTEMA_DISPONIBLE --> SISTEMA_DISPONIBLE : apagarPuesto()`
  * `PUESTO_ABIERTO --> PUESTO_ABIERTO : apagarPuesto()`
* **Modelo del dominio:** `Laboratorio`, `Puesto`, `Host`, `Estado`, `Accion`
* **Decisiones arquitectónicas:**
  * [ADR-001: Justificación y Acotamiento de Acciones, Trazabilidad y Rol Administrador](../../../../docs/adr/ADR-001-acotamiento-acciones-trazabilidad.md)
  * [ADR-002: Acotamiento de Control de Energía (WoL vs. Apagado), Realidad Hardware Dell y Exclusión Tecnológica](../../../../docs/adr/ADR-002-acotamiento-control-energia-hardware.md)
  * [ADR-004: Inclusión de la Entidad Switch, Disposición Espacial de Puestos en Cuadrícula y Aulas Híbridas](../../../../docs/adr/ADR-004-inclusion-switch-asignacion-distribuciones.md)
