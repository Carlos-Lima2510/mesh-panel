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

Modela el ciclo de vida operacional y telemático del equipo informático (`STANDBY`, `OPERATIVO`, `FALLO_LOGICO`, `DESCONECTADO`), estructurado bajo el superestado `Conectado a Red de la Universidad` para evitar solapamiento de transiciones físicas y lógicas.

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
* **[ADR-002: Acotamiento de Control de Energía (WoL vs. Apagado), Realidad Hardware Dell y Justificación Científica](../../docs/adr/ADR-002-acotamiento-control-energia-hardware.md)**: Justificación técnico-científica del retiro de apagado remoto por limitación física de hardware Dell OptiPlex (sin Intel AMT), asimetría de red y bifurcación de encendido.
* **[ADR-003: Arquitectura de Remediación de Red y GPO Startup](../../docs/adr/ADR-003-arquitectura-remediacion-gpo-exclusion-switch.md)**: *(Parcialmente superado por ADR-004 en lo relativo al Switch)* Justificación de la inviabilidad de remediación remota bajo demanda por destino compartido (*fate sharing*) y adopción del script de inicio con rollback transaccional para proteger prácticas de alumnos.
* **[ADR-004: Inclusión de la Entidad Switch, Disposición Espacial de Puestos en Cuadrícula y Aulas Híbridas](../../docs/adr/ADR-004-inclusion-switch-asignacion-distribuciones.md)**: Justificación de la inclusión de la entidad `Switch` con responsabilidades de capacidad y no-colisión, soporte para aulas híbridas (subgrupos en red docente y aislada simultáneamente) y modelado espacial directo en `Puesto` (`fila`, `columna`, pasillo central) aplicando YAGNI para descartar entidades intermedias.
* **[Matriz Documental General del Proyecto](../../docs/matriz-documental-general.md)**: Marco general de revisión sistemática y base documental de literatura técnica (2016-2026).
  * **[Matriz Específica: Control de Energía y Apagado](../../docs/matrices-documentales/matriz-referencias-apagado.md)**: Evaluación sistemática de literatura sobre mecanismos de control energético con agente, fuera de banda y sin agente.
  * **[Matriz Específica: Plataforma Microsoft y Windows Internals](../../docs/matrices-documentales/matriz-referencias-plataforma-microsoft.md)**: Evaluación de diagnósticos DHCP y comportamiento de WoL / Fast Startup en Windows 10/11.
  * **[Dossier Técnico: Plataforma Microsoft Learn](../../docs/doc/DOC-01-microsoft-windows-internals-dhcp-wol.md)**: Análisis técnico exhaustivo de eventos del sistema, comandos PowerShell y gestión de energía NDIS.

---

## 6. Flujo de Autorreparación de Red al Arranque (GPO Startup)

Complementa al autómata del `Host` y materializa el patrón transaccional con *rollback* definido en **[ADR-003](../../docs/adr/ADR-003-arquitectura-remediacion-gpo-exclusion-switch.md)** mediante el script **[gpo-remediacion-red.ps1](../../scripts/gpo-remediacion-red.ps1)** (ejecutado al inicio bajo `NT AUTHORITY\SYSTEM`):

```mermaid
flowchart TD
    A["Enciende el ordenador (antes de entrar el usuario)"] --> B{"¿Tiene algún cable de red enchufado?"}

    B -- "No" --> C1["Sin cable -> No hace nada y deja el equipo como estaba"]

    B -- "Sí" --> D["Guarda en memoria cómo estaba configurado el equipo"]
    D --> E["Pregunta por el cable si está conectado a la red de la universidad"]
    E --> F["Espera respuesta (2 s si es la universidad, hasta 60 s si nadie responde)"]

    F --> G{"¿Respondió la red de la universidad?"}

    G -- "Sí" --> H{"¿Tenía una IP manual de prácticas?"}
    H -- "Sí" --> C2A["Volvió de prácticas al cable correcto -> Borra la IP de prácticas y lo deja automático para clase"]
    H -- "No" --> C2B["Arranque normal en clase -> Confirma la red automática y queda listo para clase"]

    G -- "No (está en la red aislada)" --> J{"¿Tenía una IP manual de prácticas?"}
    J -- "Sí" --> C3["Reinició en mitad de prácticas -> Da marcha atrás y devuelve su IP manual para no romper la práctica"]
    J -- "No" --> C4["Cable equivocado pero ya en automático -> Lo deja en automático esperando el cable correcto"]

    D -. "Si ocurre un fallo inesperado" .-> C5["Camino 5: Registra un aviso sin bloquear el arranque del equipo"]
    E -. "Si ocurre un fallo inesperado" .-> C5
```
