<div align=right>

|[![](https://img.shields.io/badge/-Inicio-003366?style=flat&logo=github&logoColor=white)](/README.md) [![](https://img.shields.io/badge/-Requisitos-003366?style=flat&logo=crewunited&logoColor=white)](/RUP/01-requisitos/README.md) [![](https://img.shields.io/badge/-Diagrama_de_Contexto-003366?style=flat&logo=diagramsdotnet&logoColor=white)](/RUP/01-requisitos/00-actores-casos-uso/README.md#2-diagrama-de-contexto) [![](https://img.shields.io/badge/-Detalle_Casos_de_Uso-003366?style=flat&logo=buffer&logoColor=white)](/RUP/01-requisitos/01-detalle-casos-uso/README.md)
|-:

</div>

# OpSys > encenderPuesto()

### Especificación

<div align="center">
  <img src="../../../../images/01-requisitos/01-detalle-casos-uso/encenderPuesto/especificacion.svg" alt="Especificación encenderPuesto" />
  <p><em>Código fuente: <a href="especificacion.puml">especificacion.puml</a></em></p>
</div>

### Prototipo (Wireframe)

<div align="center">
  <img src="../../../../images/01-requisitos/01-detalle-casos-uso/encenderPuesto/wireframes.svg" alt="Wireframe encenderPuesto" />
  <p><em>Código fuente: <a href="wireframes.puml">wireframes.puml</a></em></p>
</div>

## Información del caso de uso

| Atributo | Valor |
| :--- | :--- |
| **Actor** | Administrador / Profesor |
| **Objetivo** | Encender remotamente uno o varios puestos de trabajo en reposo (`STANDBY`) o sin sesión activa de agente con enlace físico disponible mediante señal Wake-on-LAN desde la cuadrícula general o desde la ficha de detalle del puesto |
| **Tipo** | Primario, esencial |
| **Nivel** | Objetivo de usuario (User-Goal Level) |

### Descripción del caso de uso

El caso de uso permite al operador (`Administrador` o `Profesor`) iniciar el arranque remoto de uno o varios puestos del laboratorio antes o durante una sesión docente, actuando mediante difusión de Capa 2 (*Magic Packet* / Wake-on-LAN) dado que el parque Dell OptiPlex (SKU 631-ADPL) carece de Intel AMT (según **[ADR-002](../../../../docs/adr/ADR-002-acotamiento-control-energia-hardware.md)**):

1. **Modalidades de invocación:**
   * **Desde la cuadrícula general (`SISTEMA_DISPONIBLE`) de forma individual:** El operador solicita el encendido sobre un puesto específico mediante el botón compacto `[ ⚡ ]` habilitado en tarjetas en estado `⚫ STANDBY` o `🟡` (en `🟢 OPERATIVO` y `🟠 DESCONECTADO` permanece deshabilitado).
   * **Desde la cuadrícula general (`SISTEMA_DISPONIBLE`) en bloque:** El operador selecciona previamente una o varias tarjetas de puesto y solicita `[ ⚡ Encender ]` en la barra superior para emitir el encendido sobre todos los puestos elegibles de la selección.
   * **Desde la ficha técnica (`PUESTO_ABIERTO`):** El operador solicita `[ ⚡ Enviar Wake-on-LAN ]` en el pie del detalle del puesto (deshabilitado cuando el equipo ya se encuentra en `🟢 OPERATIVO`).

2. **Flujo Principal (Puestos elegibles):**
   * El operador solicita encender un puesto o una selección de puestos.
   * El sistema verifica que el puesto (o al menos uno de la selección) dispone de enlace físico apto para encendido remoto y presenta la confirmación de emisión de la orden junto con la relación de puestos destinatarios.
   * Una vez completado el arranque del sistema operativo y la reconexión del agente, el sistema presenta el estado actualizado del puesto en la vista de origen (`🟢 OPERATIVO`, o `🟡 FALLO_LOGICO` si no lograra conectividad lógica según el autómata del `Host`).

3. **Flujos Alternativos y Excepcionales:**
   * **Sin puestos elegibles o puesto ya operativo:** Si se solicita encendido en bloque sin puestos elegibles seleccionados o sobre un equipo ya `OPERATIVO`, el sistema presenta un aviso informativo indicando que no hay puestos elegibles para encendido remoto y retorna al contexto previo sin emitir órdenes.
   * **Puesto desconectado o fallo de comunicación:** Si el puesto carece de enlace físico (`DESCONECTADO`) o falla la comunicación con el servidor de gestión, el sistema presenta un mensaje de error y mantiene el estado previo sin cambios.

### Conversación detallada

#### Flujo principal (Puesto o selección elegible)

| Actor | Acción | Sistema | Respuesta |
| :--- | :--- | :--- | :--- |
| **Administrador** | solicita encender puesto o selección de puestos |||
|| **Sistema** | presenta | • confirmación de emisión de orden de encendido remoto<br>• relación de puestos incluidos en la orden<br>• estado actualizado del puesto tras el arranque |

#### Flujo alternativo 1 (Sin puestos elegibles o puesto ya Operativo)

| Actor | Acción | Sistema | Respuesta |
| :--- | :--- | :--- | :--- |
| **Administrador** | solicita encender puesto o selección de puestos |||
|| **Sistema** | presenta | • aviso informativo indicando que no hay puestos elegibles para encendido remoto |

#### Flujo alternativo 2 (Puesto Desconectado o fallo de comunicación)

| Actor | Acción | Sistema | Respuesta |
| :--- | :--- | :--- | :--- |
| **Administrador** | solicita encender puesto o selección de puestos |||
|| **Sistema** | presenta | • mensaje de error en el encendido remoto |

### Precondiciones
* El `Administrador` o el `Profesor` ha iniciado sesión en el sistema (`SISTEMA_DISPONIBLE` o `PUESTO_ABIERTO`).
* El puesto físico aloja un `Host` con dirección MAC registrada y capacidad Wake-on-LAN.
* El puesto se encuentra en estado `STANDBY` (o con enlace físico disponible sin sesión de agente).

### Postcondiciones
* Se emite la orden de encendido remoto Wake-on-LAN hacia los puestos elegibles.
* Al completar el arranque del sistema operativo y conectar el agente, el puesto transiciona a `OPERATIVO` (o a `FALLO_LOGICO` si falla la conectividad lógica).

### Referencias
* **Diagramas de contexto (Admin y Profesor):**
  * `SISTEMA_DISPONIBLE --> SISTEMA_DISPONIBLE : encenderPuesto()`
  * `PUESTO_ABIERTO --> PUESTO_ABIERTO : encenderPuesto()`
* **Modelo del dominio:** `Laboratorio`, `Puesto`, `Host`, `Estado`, `Accion`
* **Decisiones arquitectónicas:**
  * [ADR-001: Justificación y Acotamiento de Acciones, Trazabilidad y Rol Administrador](../../../../docs/adr/ADR-001-acotamiento-acciones-trazabilidad.md)
  * [ADR-002: Acotamiento de Control de Energía (WoL vs. Apagado), Realidad Hardware Dell y Exclusión Tecnológica](../../../../docs/adr/ADR-002-acotamiento-control-energia-hardware.md)
  * [ADR-004: Inclusión de la Entidad Switch, Disposición Espacial de Puestos en Cuadrícula y Aulas Híbridas](../../../../docs/adr/ADR-004-inclusion-switch-asignacion-distribuciones.md)
