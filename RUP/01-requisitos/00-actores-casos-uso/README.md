<div align=right>

|[![](https://img.shields.io/badge/-Inicio-003366?style=flat&logo=github&logoColor=white)](/README.md) [![](https://img.shields.io/badge/-RUP-003366?style=flat&logo=Elsevier&logoColor=white)](/RUP/README.md) [![](https://img.shields.io/badge/-Modelo_del_dominio-003366?style=flat&logo=diagramsdotnet&logoColor=white)](/RUP/00-modelo-del-dominio/README.md) [![](https://img.shields.io/badge/-Requisitos-003366?style=flat&logo=crewunited&logoColor=white)](/RUP/01-requisitos/README.md) [![](https://img.shields.io/badge/-Detalle_Casos_de_Uso-003366?style=flat&logo=buffer&logoColor=white)](/RUP/01-requisitos/01-detalle-casos-uso/README.md) [![](https://img.shields.io/badge/-Matriz_Documental-003366?style=flat&logo=gitbook&logoColor=white)](/docs/matriz-documental-general.md) [![](https://img.shields.io/badge/-Decisiones_ADR-003366?style=flat&logo=gitbook&logoColor=white)](/docs/adr/README.md)
|-:

</div>

# OpSys - Identificación de Actores y Casos de Uso

## Información del artefacto
* **Proyecto:** OpSys - Plataforma de Supervisión y Configuración de un Laboratorio Docente Compartido
* **Fase RUP:** Requisitos / Casos de Uso
* **Versión:** 1.1
* **Fecha:** 2026-11-16
* **Autor:** Equipo de desarrollo

---

## 1. Diagrama de Actores y Casos de Uso

Modela los casos de uso disponibles para los operadores del laboratorio (`Administrador` y `Profesor`), estructurados conforme a los límites de sesión del sistema y la segregación de responsabilidades operativas frente a las de infraestructura.

<div align="center">

| Administrador | Profesor |
| :---: | :---: |
| <img src="../../../images/01-requisitos/00-actores-casos-uso/actoresCasosUsoAdministrador.svg" alt="Diagrama de Actores y Casos de Uso - Administrador" /> | <img src="../../../images/01-requisitos/00-actores-casos-uso/actoresCasosUsoProfesor.svg" alt="Diagrama de Actores y Casos de Uso - Profesor" /> |
| *Fuente: [actoresCasosUsoAdmin.puml](actoresCasosUsoAdmin.puml)* | *Fuente: [actoresCasosUsoProfesor.puml](actoresCasosUsoProfesor.puml)* |

</div>

---

## 2. Diagrama de Contexto

Modela los estados de navegación y contextos de interfaz (`SESION_CERRADA`, `SISTEMA_DISPONIBLE` y `PUESTO_ABIERTO`) diferenciados según las capacidades autorizadas para cada rol (`Administrador` y `Profesor`), reflejando los casos de uso que disparan cada transición o bucle operativo.

### 2.1. Diagrama de Contexto del Administrador

<div align="center">
  <img src="../../../images/01-requisitos/00-actores-casos-uso/diagramaContextoAdmin.svg" alt="Diagrama de Contexto del Administrador" />
  <p><em>Fuente: <a href="diagrama-de-contexto.puml">diagrama-de-contexto.puml</a></em></p>
</div>

### 2.2. Diagrama de Contexto del Profesor

<div align="center">
  <img src="../../../images/01-requisitos/00-actores-casos-uso/diagramaContextoProfesor.svg" alt="Diagrama de Contexto del Profesor" />
  <p><em>Fuente: <a href="diagramaContextoProfesor.puml">diagramaContextoProfesor.puml</a></em></p>
</div>

---

## 3. Identificación y Descripción de Actores

Siguiendo la delimitación estricta de la frontera del sistema (*System Boundary*) y el principio de confinamiento de roles humanos fuera del Modelo del Dominio acordado en **[ADR-001](../../../docs/adr/ADR-001-acotamiento-acciones-trazabilidad.md)**, se modelan exclusivamente actores humanos que inician interacciones, diferenciando la administración técnica de la infraestructura frente a la operación docente en el aula:

| Actor | Tipo | Descripción y Responsabilidad |
| :--- | :---: | :--- |
| **`UsuarioNoLogueado`** | Humano / Primario | Usuario anónimo que accede inicialmente a la interfaz web sin credenciales validadas. Su única interacción permitida es identificarse mediante el caso de uso `iniciarSesion()`. |
| **`Administrador`** | Humano / Primario | Responsable técnico y administrador del laboratorio una vez autenticado. Tiene control total para supervisar la telemetría en tiempo real, dimensionar la cuadrícula espacial (`dimensionarCuadricula()`), asignar puestos a los switches (`asignarPuestosASwitch()`), emitir encendido remoto por WoL, apagar remotamente puestos operativos (`apagarPuesto()`), alternar el modo operativo y cerrar su sesión. |
| **`Profesor`** | Humano / Primario | Docente que imparte clase o prácticas en el laboratorio una vez autenticado. Puede supervisar la telemetría en tiempo real (`consultarEstadoPuestos()`), inspeccionar el detalle de un puesto (`consultarDetallePuesto()`), encender equipos por WoL (`encenderPuesto()`), apagar remotamente equipos operativos (`apagarPuesto()`), alternar el contexto operativo entre Clase y Práctica (`cambiarModo()`) y cerrar su sesión (`cerrarSesion()`), sin acceso a la configuración estructural de la cuadrícula ni al mapeo físico de switches. |

### Justificación de Exclusión de Sistemas Externos como Actores
* **Servidor MeshCentral y Switch Docente:** No constituyen actores del modelo de casos de uso porque **no inician peticiones hacia el sistema** ni persiguen objetivos de usuario. Son **servicios externos de infraestructura** a los que el backend consulta activamente mediante adaptadores (SNMP v2c y CLI/API) durante la resolución interna de la telemetría.
* **Puestos Cliente (Workstations):** Actúan como receptores pasivos en Capa 2 (*Magic Packet* de difusión); carecen de interactividad o capacidad de iniciar flujos en el panel.

---

## 4. Catálogo Consolidado de Casos de Uso

El catálogo consta de **9 casos de uso** a nivel de objetivo de usuario (*User-Goal Level*), organizados según su ámbito funcional:

### 4.1. Gestión de Acceso y Sesión

#### `iniciarSesion()`
* **Actor Principal:** `UsuarioNoLogueado`.
* **Descripción:** El usuario introduce sus credenciales de acceso. Tras una autenticación exitosa, el sistema inicializa la sesión y transiciona al usuario al rol correspondiente (`Administrador` o `Profesor`).
* **Precondición:** El usuario no se encuentra autenticado en el sistema.
* **Postcondición:** Se habilita el acceso al panel de control del laboratorio según los permisos del rol autenticado (`Administrador` o `Profesor`).

#### `cerrarSesion()`
* **Actor Principal:** `Administrador`, `Profesor`.
* **Descripción:** El operador finaliza voluntariamente su sesión activa en el panel, invalidando el contexto autenticado.
* **Precondición:** Existe una sesión activa de `Administrador` o `Profesor`.
* **Postcondición:** La sesión queda revocada y el actor regresa al estado `UsuarioNoLogueado`.

---

### 4.2. Observabilidad y Diagnóstico Telemático

#### `consultarEstadoPuestos()`
* **Actor Principal:** `Administrador`, `Profesor`.
* **Descripción:** El sistema realiza la correlación determinista en memoria de Capa 1 (enlace físico en Switch Docente vía SNMP) y Capa 7 (presencia de agente en MeshCentral), retornando la cuadrícula con el estado semafórico en tiempo real de todos los puestos (`OPERATIVO`, `STANDBY`, `FALLO_LOGICO`, `RED_AISLADA`, `DESCONECTADO`), las métricas agregadas (KPIs) y el contexto operativo del aula.
* **Precondición:** El `Administrador` o el `Profesor` se encuentra autenticado.
* **Postcondición:** Se presenta visualmente la malla completa del aula con el estado actualizado de cada mesa de trabajo.

#### `consultarDetallePuesto()`
* **Actor Principal:** `Administrador`, `Profesor`.
* **Descripción:** Permite inspeccionar en profundidad la ficha técnica y de cableado estructurado de un puesto específico al interactuar con su tarjeta en la cuadrícula (roseta física de pared `toma`, boca asignada en el switch, dirección MAC, IP lógica y desglose del diagnóstico determinista).
* **Precondición:** La cuadrícula de puestos se encuentra desplegada.
* **Postcondición:** Se visualizan los metadatos y el diagnóstico pormenorizado del puesto seleccionado.

---

### 4.3. Control Operativo y Energía

#### `encenderPuesto()`
* **Actor Principal:** `Administrador`, `Profesor`.
* **Descripción:** Envía un paquete de difusión Ethernet de Capa 2 (*Magic Packet* / *Wake-on-LAN*) dirigido a la dirección MAC del puesto de trabajo en estado de reposo (`STANDBY`), activando la fuente de alimentación a través de la interfaz de red para preparar el equipo antes de la clase.
* **Precondición:** El puesto físico cuenta con un host asignado y se encuentra en estado `STANDBY` (chip PHY energizado en reposo $S5$).
* **Postcondición:** Se emite el paquete *Magic Packet* y el equipo inicia su secuencia de arranque.
* **Nota de Alcance ([ADR-002](../../../docs/adr/ADR-002-acotamiento-control-energia-hardware.md)):** `encenderPuesto()` es el único mecanismo de arranque, dado que los Dell OptiPlex carecen de Intel AMT (FPF fundidos de fábrica). El apagado se cubre aparte en `apagarPuesto()`.

#### `apagarPuesto()`
* **Actor Principal:** `Administrador`, `Profesor`.
* **Descripción:** Solicita el apagado remoto de un puesto de trabajo encendido. La orden se ejecuta a través del **MeshAgent** (Capa 7), por lo que solo es posible mientras el agente mantiene su conexión con MeshCentral.
* **Precondición:** El usuario está autenticado y el puesto se encuentra en estado `OPERATIVO`. En `STANDBY`, `FALLO_LOGICO` y `DESCONECTADO` la acción permanece deshabilitada, pues no hay agente alcanzable (*fate sharing*).
* **Postcondición:** Se envía la orden de apagado al equipo y el puesto transiciona a `STANDBY` al cortarse el agente y mantenerse el enlace físico.
* **Nota de Alcance ([ADR-002](../../../docs/adr/ADR-002-acotamiento-control-energia-hardware.md)):** No existe apagado fuera de banda (sin Intel AMT); solo se ofrece el apagado in-band vía MeshAgent en estado `OPERATIVO`.

---

### 4.4. Configuración y Topología del Aula

#### `asignarPuestosASwitch()`
* **Actor Principal:** `Administrador` (exclusivo; restringido para `Profesor`).
* **Descripción:** Permite asociar uno o múltiples puestos físicos (mediante selección directa o checkboxes en la interfaz) al **Switch Docente** (red universitaria ordinaria) o al **Switch de Prácticas** (red aislada para laboratorios de redes y sistemas). Permite configurar escenarios homogéneos o aulas híbridas con subgrupos simultáneos sin generar falsos positivos de desconexión.
* **Precondición:** El `Administrador` se encuentra autenticado, los puestos a reasignar existen en la cuadrícula activa y los conmutadores destino están definidos en el inventario.
* **Postcondición:** Se actualiza la asignación `puesto.switch_id` y el motor de evaluación recalcula de inmediato los diagnósticos semafóricos de los puestos afectados.

#### `dimensionarCuadricula()`
* **Actor Principal:** `Administrador` (exclusivo; restringido para `Profesor`).
* **Descripción:** Permite ajustar en tiempo de ejecución las dimensiones espaciales de la cuadrícula del laboratorio especificando el número de filas ($F$) y columnas ($C$). El sistema calcula automáticamente la disposición física dividiendo las columnas en dos hileras simétricas separadas por un **pasillo central**.
* **Precondición:** El `Administrador` se encuentra autenticado e introduce valores válidos para filas ($F \ge 1$) y columnas ($C \ge 2$).
* **Postcondición:** La cuadrícula espacial se redimensiona y recalcula la distribución de puestos y pasillo central.

#### `cambiarModo()`
* **Actor Principal:** `Administrador`, `Profesor`.
* **Descripción:** Conmuta la heurística contextual de interpretación de enlaces a nivel de todo el aula o por hilera (delimitada por el pasillo central) entre **`Modo Clase`** (un puerto `DOWN` indica anomalía física o cable desconectado $\rightarrow$ `DESCONECTADO`) y **`Modo Práctica`** (un puerto `DOWN` indica traslado legítimo del latiguillo al rack de prácticas $\rightarrow$ `RED_AISLADA`). Permite al operador seleccionar el modo y el alcance de aplicación (`Toda el aula`, `Hilera Izquierda` o `Hilera Derecha`) para dar soporte a escenarios de aulas híbridas con subgrupos de prácticas simultáneos sin generar falsas alarmas de desconexión.
* **Precondición:** El laboratorio se encuentra activo.
* **Postcondición:** Se actualizan los atributos `laboratorio.modo` y `laboratorio.alcancePractica`, reevaluando en memoria en $< 1\text{ ms}$ el estado semafórico de los puestos según el alcance seleccionado y difundiendo el nuevo snapshot vía Server-Sent Events (SSE).

---

## 5. Trazabilidad con Decisiones Arquitectónicas (ADRs)

* **[ADR-001: Justificación y Acotamiento de Acciones, Trazabilidad y Rol Administrador](../../../docs/adr/ADR-001-acotamiento-acciones-trazabilidad.md):** Fundamenta la existencia del `Administrador` como único operador humano en la frontera del sistema y descarta la reificación de acciones como clases del dominio en favor de casos de uso operativos.
* **[ADR-002: Acotamiento de Control de Energía (WoL vs Apagado)](../../../docs/adr/ADR-002-acotamiento-control-energia-hardware.md):** Fundamenta por qué `encenderPuesto()` se limita a WoL y por qué `apagarPuesto()` solo es viable vía MeshAgent en estado `OPERATIVO`, bajo las restricciones de hardware del parque Dell OptiPlex (SKU 631-ADPL).
* **[ADR-004: Inclusión del Switch, Cuadrícula Dinámica y Aulas Híbridas](../../../docs/adr/ADR-004-inclusion-switch-asignacion-distribuciones.md):** Justifica la parametrización dinámica en `dimensionarCuadricula()` (filas, columnas y pasillo central) y la asignación granular de red mediante `asignarPuestosASwitch()`.
* **[Diagrama de Estados del Laboratorio (Modelo del Dominio)](../../00-modelo-del-dominio/README.md#4-diagrama-de-estados-del-laboratorio):** Modela el ciclo dinámico de alternancia gobernado por `cambiarModo()` (`EN_CLASE` $\leftrightarrow$ `EN_PRACTICA`).
