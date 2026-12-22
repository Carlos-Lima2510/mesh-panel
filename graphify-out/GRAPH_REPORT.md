# Graph Report - mesh-panel  (2026-12-22)

## Corpus Check
- 76 files · ~89,000 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 31 file(s) not represented in the graph (top: .puml 26, .example 1, (none) 1)
- WARNING: 31 of 134 files seen (23%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 710 nodes · 1011 edges · 54 communities (26 shown, 28 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 80 edges (avg confidence: 0.91)
- Token cost: 177,006 input · 6,991 output

## Graph Freshness
- Built from commit: `f80bd2cc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- Accion
- test-domain.js
- Información del caso de uso
- Laboratorio
- telemetry-daemon
- SnmpSwitchProvider
- procesarDatosLaboratorio
- Puesto
- DashboardRenderer
- Router
- 2. Auditoría Física de Enlace por Switch (SNMP Directo)
- auto-compile-plantuml.py
- Host
- ADR-004: Inclusión de la Entidad Switch
- package.json
- Host
- Switch
- SseClient
- consultarDetallePuesto
- consultarEstadoPuestos
- dimensionarCuadricula
- Auditor RUP de Élite: Actores, Casos de Uso y Prototipos
- test-switch.sh
- abrirModalDimensionar
- Guía de Modelado RUP y Reglas del Agente
- Estado
- LaboratorioService.js
- Diagrama de Clases de Dominio
- Microsoft-Windows-DHCP Client Events/Operational
- Zero-Touch Architecture
- REF-01: Byon et al. (2015)
- Red
- rup-auditor.md
- Auditoría de Red SNMPwalk: Estado de Bocas (UP/DOWN) y Velocidades de Negociación
- Información del caso de uso
- Síntesis Arquitectónica: Modelo Agentless (SNMP + GPO + WoL) vs. Modelo con Agente (MeshCentral + SNMP)
- LaboratorioController
- Información del caso de uso
- abrirModalAsignarSwitch
- Proceso Unificado RUP · OpSys
- Matriz Específica MDE-03: Evaluación y Comparativa de Mecanismos de Observabilidad de Red y Telemetría en Puestos de Trabajo
- estaNodoApagando
- Referencias
- daemon.js
- SseBroadcaster
- PowerController

## God Nodes (most connected - your core abstractions)
1. `Laboratorio` - 30 edges
2. `Puesto` - 26 edges
3. `Accion` - 20 edges
4. `Host` - 19 edges
5. `Switch` - 17 edges
6. `ADR-004: Inclusión de la Entidad Switch` - 17 edges
7. `MeshCentralAdapter` - 15 edges
8. `DashboardRenderer` - 14 edges
9. `SnmpSwitchProvider` - 14 edges
10. `ADR-001: Justificación y Acotamiento de Acciones` - 14 edges

## Surprising Connections (you probably didn't know these)
- `6.2. Ancla de Identidad y Encendido Determinista (WoL en Standby S5)` --references--> `Puesto`  [INFERRED]
  docs/matrices-documentales/matriz-evaluacion-mecanismos-observabilidad.md → daemon/domain/Puesto.js
- `Precondiciones` --references--> `Host`  [INFERRED]
  RUP/01-requisitos/01-detalle-casos-uso/apagarPuesto/README.md → daemon/domain/Host.js
- `Referencias` --references--> `Host`  [INFERRED]
  RUP/01-requisitos/01-detalle-casos-uso/asignarPuestosASwitch/README.md → daemon/domain/Host.js
- `Referencias` --references--> `Host`  [INFERRED]
  RUP/01-requisitos/01-detalle-casos-uso/cambiarModo/README.md → daemon/domain/Host.js
- `Referencias` --references--> `Host`  [INFERRED]
  RUP/01-requisitos/01-detalle-casos-uso/consultarDetallePuesto/README.md → daemon/domain/Host.js

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Configuration and Topology Use Cases** — cu_asignarpuestosaswitch, cu_dimensionarcuadricula, cu_cambiarmodo [EXTRACTED 1.00]
- **Core Domain Entities** — domain_laboratorio, domain_puesto, domain_host, domain_switch [EXTRACTED 1.00]
- **Laboratory Monitoring and Configuration Flow** — images_01_requisitos_01_detalle_casos_uso_consultar_detalle_puesto_especificacion_consultar_detalle_puesto, images_01_requisitos_01_detalle_casos_uso_consultar_estado_puestos_especificacion_consultar_estado_puestos, images_01_requisitos_01_detalle_casos_uso_dimensionar_cuadricula_especificacion_dimensionar_cuadricula [EXTRACTED 1.00]
- **Rationale for Discarding OOB/Agent-based Shutdown** — ref_02_wijekoon_2011, ref_09_agarwal_2009, ref_10_ruan_2014, opsys_zero_touch_architecture [EXTRACTED 1.00]
- **Observability and Diagnosis Flow** — domain_estado_evaluadorestado, cu_consultarestadopuestos, cu_consultardetallepuesto [INFERRED 0.85]

## Communities (54 total, 28 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.02
Nodes (83): OpSys - Supervisión de Laboratorio, btnApagarSeleccionados, btnApagarSeleccionadosText, btnAplicarCuadricula, btnAplicarRangoSwitch, btnAsignarSwitch, btnAsignarSwitchText, btnClearSearch (+75 more)

### Community 1 - "Accion"
Cohesion: 0.05
Nodes (15): Accion, Estado, EstadoDesconectado, EstadoFalloLogico, EstadoOperativo, EstadoRedAislada, EstadoSinTelemetria, EstadoStandby (+7 more)

### Community 2 - "test-domain.js"
Cohesion: 0.05
Nodes (30): assert, desalojado, estAislada, estCableadoDown, estCableadoUp, estDerEnClase, estDhcp, estGris (+22 more)

### Community 3 - "Información del caso de uso"
Cohesion: 0.17
Nodes (12): Conversación detallada, Descripción del caso de uso, Especificación, Flujo alternativo 1 (Sin puestos seleccionados previamente), Flujo alternativo 2 (Cancelación de la operación), Flujo principal (Puestos seleccionados y mapeo confirmado), Información del caso de uso, OpSys > asignarPuestosASwitch() (+4 more)

### Community 4 - "Laboratorio"
Cohesion: 0.10
Nodes (3): LaboratorioService, resolverPuertoDisponible(), Laboratorio

### Community 5 - "telemetry-daemon"
Cohesion: 0.07
Nodes (29): context, dockerfile, networks, tfg-net, services, telemetry-daemon, virtual-switch, web (+21 more)

### Community 6 - "SnmpSwitchProvider"
Cohesion: 0.13
Nodes (6): NetworkProvider, SimulatedSwitchProvider, snmp, SnmpSwitchProvider, assert, testSnmpSwitchProvider()

### Community 7 - "procesarDatosLaboratorio"
Cohesion: 0.20
Nodes (16): actualizarBotonesAsignacion(), actualizarBotonesModo(), actualizarSelectRangeOptions(), actualizarVista(), aplicarAjustePantalla(), aplicarDimensionesCuadricula(), cambiarModo(), cerrarModalAsignarSwitch() (+8 more)

### Community 8 - "Puesto"
Cohesion: 0.14
Nodes (3): crearPuestosCuadricula(), resolverSwitchPorDefectoSlot(), Puesto

### Community 11 - "2. Auditoría Física de Enlace por Switch (SNMP Directo)"
Cohesion: 0.25
Nodes (7): 1. Matriz de Puestos de Trabajo (Puestos 01 a 56), 2.1 Switch `10.10.136.13` -- Switch Principal Docente (Dell/Cisco Managed Rack), 2.2 Switch `10.10.136.39` -- Switch Auxiliar Laboratorio (.39), 2.3 Switch `10.10.136.42` -- Switch Auxiliar Laboratorio (.42), 2. Auditoría Física de Enlace por Switch (SNMP Directo), 3. Conclusiones y Diagnóstico Técnico, Matriz de Telemetría: Puestos, Equipos, Switches y Velocidades de Enlace

### Community 12 - "auto-compile-plantuml.py"
Cohesion: 0.17
Nodes (14): append3bytes(), compile_puml_to_svg(), encode6bit(), get_target_svg_paths(), main(), plantuml_encode(), main(), should_update_graph() (+6 more)

### Community 13 - "Host"
Cohesion: 0.29
Nodes (7): Guía de Contexto, Arquitectura y Reglas del Proyecto, EvaluadorEstado, Host, Laboratorio, Puesto, Switch, Arquitectura de Telemetría SNMP y Observabilidad Física

### Community 14 - "ADR-004: Inclusión de la Entidad Switch"
Cohesion: 0.12
Nodes (28): Administrador, DOC-MS-02: Wake on LAN behavior in Windows 10/11, ADR-001: Justificación y Acotamiento de Acciones, ADR-002: Acotamiento de Control de Energía, ADR-003: Arquitectura de Remediación de Red, ADR-004: Inclusión de la Entidad Switch, Catálogo de Decisiones, Registros de Decisiones Arquitectónicas (ADR) (+20 more)

### Community 15 - "package.json"
Cohesion: 0.20
Nodes (10): dependencies, net-snmp@^3.29.2, description, main, name, scripts, start, test (+2 more)

### Community 16 - "Host"
Cohesion: 0.05
Nodes (38): Host, Conversación detallada, Descripción del caso de uso, Especificación, Flujo alternativo 1 (Puesto no Operativo o sin puestos Operativos seleccionados), Flujo alternativo 2 (Cancelación de la operación), Flujo alternativo 3 (Fallo de comunicación al emitir la orden), Flujo principal (Puesto Operativo y confirmación aceptada) (+30 more)

### Community 22 - "Auditor RUP de Élite: Actores, Casos de Uso y Prototipos"
Cohesion: 0.13
Nodes (14): 1. El Núcleo Metodológico: La Rúbrica de Requisitos (30% - 40% - 30%), 2. Los Actores: Reglas y Distinciones Críticas, 3. Diagramas de Contexto (Context Navigation Automaton), 4. Especificación Formal de Casos de Uso (`especificacion.puml`), 5. Gramática Estricta de Verbos (Indicaciones vs. Contraindicaciones), 6. Prototipado de Interfaz de Usuario (`wireframes.puml` con PlantUML Salt), 7. Estructura de Directorios y Política de Espejo, 8. Procedimiento de Auditoría Paso a Paso (+6 more)

### Community 32 - "Estado"
Cohesion: 0.22
Nodes (9): Conversación detallada, Descripción del caso de uso, Especificación, Flujo alternativo (Fallo de comunicación con la infraestructura), Flujo principal (Infraestructura disponible), Información del caso de uso, OpSys > consultarEstadoPuestos(), Prototipo (Wireframe) (+1 more)

### Community 40 - "Auditoría de Red SNMPwalk: Estado de Bocas (UP/DOWN) y Velocidades de Negociación"
Cohesion: 0.33
Nodes (5): Auditoría de Red SNMPwalk: Estado de Bocas (UP/DOWN) y Velocidades de Negociación, Resumen Consolidado de Velocidades Negociadas, Switch `10.10.136.13` -- Switch Principal Rack (sw13), Switch `10.10.136.39` -- Switch Auxiliar Laboratorio (sw39), Switch `10.10.136.42` -- Switch Auxiliar Laboratorio (sw42)

### Community 41 - "Información del caso de uso"
Cohesion: 0.15
Nodes (12): Conversación detallada, Descripción del caso de uso, Especificación, Flujo alternativo 1 (Cancelación de la operación), Flujo alternativo 2 (Fallo de comunicación), Flujo principal (Cierre confirmado), Información del caso de uso, OpSys > cerrarSesion() (+4 more)

### Community 42 - "Síntesis Arquitectónica: Modelo Agentless (SNMP + GPO + WoL) vs. Modelo con Agente (MeshCentral + SNMP)"
Cohesion: 0.20
Nodes (10): 1. Contexto Real del Aula -2.6 y Origen del Problema, 2. Por qué los Sondeos de Red Típicos Fallan, 3. La Revelación del Apagado por GPO: ¿Realmente Necesitamos el Agente?, 4. Comparativa de los Dos Modelos Arquitectónicos, 5. El Flujo de Identidad de la MAC y la Autonomía del Wake-on-LAN, 6. Para qué sirve el Caso de Uso `CU-04: asignarPuestosASwitch`, 7. Conclusiones y Dictamen de Ingeniería, A. El Descarte Definitivo del Ping (ICMP) (+2 more)

### Community 44 - "Información del caso de uso"
Cohesion: 0.15
Nodes (12): Conversación detallada, Descripción del caso de uso, Especificación, Flujo alternativo 1 (Campos vacíos o formato inválido), Flujo alternativo 2 (Credenciales incorrectas o usuario no autorizado), Flujo principal (Credenciales válidas), Información del caso de uso, OpSys > iniciarSesion() (+4 more)

### Community 45 - "abrirModalAsignarSwitch"
Cohesion: 0.29
Nodes (6): abrirModalAsignarSwitch(), actualizarTablaModalAsignar(), escapeHtml(), formatearEtiquetaSwitchDetalle(), obtenerCatalogoSwitchesGestionados(), poblarSelectorSwitchDetalle()

### Community 46 - "Proceso Unificado RUP · OpSys"
Cohesion: 0.40
Nodes (4): 1. Disciplinas y Fases RUP, 2. Trazabilidad de Casos de Uso, Información del proceso, Proceso Unificado RUP · OpSys

### Community 47 - "Matriz Específica MDE-03: Evaluación y Comparativa de Mecanismos de Observabilidad de Red y Telemetría en Puestos de Trabajo"
Cohesion: 0.09
Nodes (23): 1. Planteamiento del Problema y Origen del Debate Técnico, 2. Matriz Comparativa Multidimensional Consolidada, 3.1. Alternativa 1: Ping (ICMP Echo Request) + SNMP — La Falsa Simplicidad, 3.2. Alternativa 2: ARP Request + SNMP — La Astucia de Capa 2 con Peajes de Infraestructura, 3.3. Alternativa 3: MeshAgent (Capa 7) + SNMP (Capa 1) — Arquitectura de Referencia OpSys, 3. Análisis Técnico Detallado por Alternativa, 4.1. Punto Único de Fallo (*Single Point of Failure - SPoF*), 4.2. Superficie de Ataque y Privilegios en el Host (+15 more)

### Community 49 - "Referencias"
Cohesion: 0.22
Nodes (9): Conversación detallada, Descripción del caso de uso, Especificación, Flujo alternativo (Fallo de lectura o puesto no encontrado), Flujo principal (Puesto identificado en el laboratorio), Información del caso de uso, OpSys > consultarDetallePuesto(), Prototipo (Wireframe) (+1 more)

### Community 50 - "daemon.js"
Cohesion: 0.07
Nodes (14): apagarGracefully(), http, laboratorioController, laboratorioService, meshAdapter, pollTimer, powerController, router (+6 more)

## Knowledge Gaps
- **16 isolated node(s):** `OpSys - Supervisión de Laboratorio`, `Modal: Detalle de Puesto`, `Button: Consultar estado`, `Button: Dimensionar`, `Laboratorio` (+11 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 389 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **28 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Puesto` connect `Puesto` to `Estado`, `LaboratorioService.js`, `Accion`, `Información del caso de uso`, `test-domain.js`, `Matriz Específica MDE-03: Evaluación y Comparativa de Mecanismos de Observabilidad de Red y Telemetría en Puestos de Trabajo`, `Host`, `Referencias`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `Laboratorio` (e.g. with `Referencias` and `Referencias`) actually correct?**
  _`Laboratorio` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `OpSys - Supervisión de Laboratorio`, `Modal: Detalle de Puesto`, `Button: Consultar estado` to the rest of the system?**
  _16 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.022988505747126436 - nodes in this community are weakly interconnected._
- **Why does `Información del caso de uso` connect `Información del caso de uso` to `Puesto`, `Switch`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `Puesto` (e.g. with `6.2. Ancla de Identidad y Encendido Determinista (WoL en Standby S5)` and `Referencias`) actually correct?**
  _`Puesto` has 9 INFERRED edges - model-reasoned connections that need verification._
- **Should `Accion` be split into smaller, more focused modules?**
  _Cohesion score 0.053613053613053616 - nodes in this community are weakly interconnected._