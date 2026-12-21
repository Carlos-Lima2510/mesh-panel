<div align=right>

|[![](https://img.shields.io/badge/-Inicio-003366?style=flat&logo=github&logoColor=white)](/README.md) [![](https://img.shields.io/badge/-RUP-003366?style=flat&logo=Elsevier&logoColor=white)](/RUP/README.md) [![](https://img.shields.io/badge/-Modelo_del_dominio-003366?style=flat&logo=diagramsdotnet&logoColor=white)](/RUP/00-modelo-del-dominio/README.md) [![](https://img.shields.io/badge/-Requisitos-003366?style=flat&logo=crewunited&logoColor=white)](/RUP/01-requisitos/README.md) [![](https://img.shields.io/badge/-Detalle_Casos_de_Uso-003366?style=flat&logo=buffer&logoColor=white)](/RUP/01-requisitos/01-detalle-casos-uso/README.md) [![](https://img.shields.io/badge/-Matriz_Documental-003366?style=flat&logo=gitbook&logoColor=white)](/docs/matriz-documental-general.md) [![](https://img.shields.io/badge/-Decisiones_ADR-003366?style=flat&logo=gitbook&logoColor=white)](/docs/adr/README.md)
|-:

</div>

# OpSys - Requisitos del Sistema y Casos de Uso

## Información de la fase
* **Proyecto:** OpSys - Plataforma de Supervisión y Configuración de un Laboratorio Docente Compartido
* **Fase RUP:** Requisitos / Casos de Uso
* **Versión:** 1.0
* **Fecha:** 2026-11-17
* **Autor:** Equipo de desarrollo

---

## 1. Organización de la Fase de Requisitos

La disciplina de Requisitos se divide en dos niveles complementarios de modelado y documentación:

```text
RUP/01-requisitos/
├── 00-actores-casos-uso/              # Modelo global de actores, catálogo de CUs y navegación
│   ├── README.md                      # Documento concentrador de actores y contexto
│   ├── actoresCasosUsoAdmin.puml      # Diagrama de Actores y Casos de Uso (Administrador)
│   ├── actoresCasosUsoProfesor.puml   # Diagrama de Actores y Casos de Uso (Profesor)
│   ├── diagrama-de-contexto.puml      # Diagrama de Contexto del Administrador
│   └── diagramaContextoProfesor.puml  # Diagrama de Contexto del Profesor
└── 01-detalle-casos-uso/              # Fichas detalladas y prototipos por caso de uso
    └── consultarEstadoPuestos/        # Ficha, especificación formal y wireframe
```

---

## 2. Caminos Principales

### [00 - Actores, Catálogo y Diagrama de Contexto](00-actores-casos-uso/README.md)
* **Contenido:**
  * Identificación y caracterización estricta de actores (`UsuarioNoLogueado`, `Administrador` y `Profesor`), excluyendo sistemas externos según la frontera del sistema.
  * Catálogo consolidado de los **9 casos de uso** del sistema organizados por áreas funcionales y diferenciados por rol.
  * Diagramas de Contexto de la interfaz de usuario diferenciados por rol (`SESION_CERRADA`, `SISTEMA_DISPONIBLE`, `PUESTO_ABIERTO`).
  * Matriz de trazabilidad con decisiones arquitectónicas (**ADR-001**, **ADR-002**, **ADR-004**).
* 👉 **[Acceder al Modelo de Actores y Diagrama de Contexto](00-actores-casos-uso/README.md)**

---

### [01 - Detalle y Prototipado de Casos de Uso](01-detalle-casos-uso/README.md)
* **Contenido:**
  * Especificación formal paso a paso mediante diagramas de estados (gramática estricta de interacción Actor-Sistema con nodos `<<choice>>`).
  * Prototipos navegables de interfaz de usuario diseñados en PlantUML Salt.
  * Fichas descriptivas normalizadas con atributos, objetivos, pre/postcondiciones y referencias.
  * Tabla de seguimiento del estado de detallado de los 9 casos de uso.
* 👉 **[Acceder al Detalle de Casos de Uso y Prototipos](01-detalle-casos-uso/README.md)**
