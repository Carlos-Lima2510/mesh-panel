<div align=right>

|[![](https://img.shields.io/badge/-Inicio-003366?style=flat&logo=github&logoColor=white)](/README.md) [![](https://img.shields.io/badge/-Requisitos-003366?style=flat&logo=crewunited&logoColor=white)](/RUP/01-requisitos/README.md) [![](https://img.shields.io/badge/-Diagrama_de_Contexto-003366?style=flat&logo=diagramsdotnet&logoColor=white)](/RUP/01-requisitos/00-actores-casos-uso/README.md#2-diagrama-de-contexto) [![](https://img.shields.io/badge/-Detalle_Casos_de_Uso-003366?style=flat&logo=buffer&logoColor=white)](/RUP/01-requisitos/01-detalle-casos-uso/README.md)
|-:

</div>

# OpSys > cerrarSesion()

### Especificación

<div align="center">
  <img src="../../../../images/01-requisitos/01-detalle-casos-uso/cerrarSesion/especificacion.svg" alt="Especificación cerrarSesion" />
  <p><em>Código fuente: <a href="especificacion.puml">especificacion.puml</a></em></p>
</div>

### Prototipo (Wireframe)

<div align="center">
  <img src="../../../../images/01-requisitos/01-detalle-casos-uso/cerrarSesion/wireframes.svg" alt="Wireframe cerrarSesion" />
  <p><em>Código fuente: <a href="wireframes.puml">wireframes.puml</a></em></p>
</div>

## Información del caso de uso

| Atributo | Valor |
| :--- | :--- |
| **Actor** | Administrador / Profesor |
| **Objetivo** | Finalizar voluntariamente la sesión activa en el panel de control del laboratorio, invalidando el acceso autenticado y retornando a la pantalla de acceso inicial |
| **Tipo** | Primario, soporte |
| **Nivel** | Objetivo de usuario (User-Goal Level) |

### Descripción del caso de uso

El caso de uso permite al operador autenticado (`Administrador` o `Profesor`) abandonar de forma segura el cuadro de mando del laboratorio (`SISTEMA_DISPONIBLE`) al concluir su jornada docente o técnica:

1. **Flujo Principal (Cierre confirmado):**
   * El operador solicita cerrar sesión desde la barra superior del cuadro de mando (`[🚪 Cerrar sesión]`).
   * El sistema presenta un diálogo de confirmación indicando el operador actual y permitiendo solicitar confirmar o cancelar el cierre de sesión.
   * El operador solicita confirmar cierre de sesión.
   * El sistema revoca la sesión activa y presenta la pantalla de acceso inicial (`SESION_CERRADA`), devolviendo al operador al estado `UsuarioNoLogueado`.

2. **Flujos Alternativos y Excepcionales:**
   * **Cancelación del cierre de sesión:** Si en el diálogo de confirmación el operador solicita cancelar cierre de sesión, el sistema retorna al cuadro de mando (`SISTEMA_DISPONIBLE`) manteniendo la sesión activa sin cambios.
   * **Fallo de comunicación:** Si se produce un error de comunicación al intentar revocar la sesión, el sistema presenta un mensaje de error y mantiene al operador en `SISTEMA_DISPONIBLE`.

### Conversación detallada

#### Flujo principal (Cierre confirmado)

| Actor | Acción | Sistema | Respuesta |
| :--- | :--- | :--- | :--- |
| **Administrador** | solicita cerrar sesión |||
|| **Sistema** | presenta | • diálogo de confirmación de cierre de sesión |
|| **Sistema** | permite solicitar | • confirmar cierre de sesión<br>• cancelar cierre de sesión |
| **Administrador** | solicita confirmar cierre de sesión |||
|| **Sistema** | presenta | • pantalla de acceso con la sesión cerrada |

#### Flujo alternativo 1 (Cancelación de la operación)

| Actor | Acción | Sistema | Respuesta |
| :--- | :--- | :--- | :--- |
| **Administrador** | solicita cancelar cierre de sesión |||
|| **Sistema** | presenta | • cuadro de mando manteniendo la sesión activa |

#### Flujo alternativo 2 (Fallo de comunicación)

| Actor | Acción | Sistema | Respuesta |
| :--- | :--- | :--- | :--- |
| **Administrador** | solicita confirmar cierre de sesión |||
|| **Sistema** | presenta | • mensaje de error en el cierre de sesión |

### Precondiciones
* Existe una sesión activa de `Administrador` o `Profesor` en el sistema (`SISTEMA_DISPONIBLE`).

### Postcondiciones
* La sesión activa queda finalizada y el sistema transiciona a `SESION_CERRADA` (`UsuarioNoLogueado`).

### Referencias
* **Diagramas de contexto (Admin y Profesor):**
  * `SISTEMA_DISPONIBLE --> SESION_CERRADA : cerrarSesion()`
* **Modelo del dominio:** Ninguno (la gestión de sesión se confina a la frontera del sistema según `ADR-001`).
* **Decisiones arquitectónicas:**
  * [ADR-001: Justificación y Acotamiento de Acciones, Trazabilidad y Rol Administrador](../../../../docs/adr/ADR-001-acotamiento-acciones-trazabilidad.md)
