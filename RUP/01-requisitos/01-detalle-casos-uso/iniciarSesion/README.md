<div align=right>

|[![](https://img.shields.io/badge/-Inicio-003366?style=flat&logo=github&logoColor=white)](/README.md) [![](https://img.shields.io/badge/-Requisitos-003366?style=flat&logo=crewunited&logoColor=white)](/RUP/01-requisitos/README.md) [![](https://img.shields.io/badge/-Diagrama_de_Contexto-003366?style=flat&logo=diagramsdotnet&logoColor=white)](/RUP/01-requisitos/00-actores-casos-uso/README.md#2-diagrama-de-contexto) [![](https://img.shields.io/badge/-Detalle_Casos_de_Uso-003366?style=flat&logo=buffer&logoColor=white)](/RUP/01-requisitos/01-detalle-casos-uso/README.md)
|-:

</div>

# OpSys > iniciarSesion()

### Especificación

<div align="center">
  <img src="../../../../images/01-requisitos/01-detalle-casos-uso/iniciarSesion/especificacion.svg" alt="Especificación iniciarSesion" />
  <p><em>Código fuente: <a href="especificacion.puml">especificacion.puml</a></em></p>
</div>

### Prototipo (Wireframe)

<div align="center">
  <img src="../../../../images/01-requisitos/01-detalle-casos-uso/iniciarSesion/wireframes.svg" alt="Wireframe iniciarSesion" />
  <p><em>Código fuente: <a href="wireframes.puml">wireframes.puml</a></em></p>
</div>

## Información del caso de uso

| Atributo | Valor |
| :--- | :--- |
| **Actor** | UsuarioNoLogueado |
| **Objetivo** | Autenticarse en el sistema mediante credenciales válidas para acceder al cuadro de mando del laboratorio con los permisos del rol asignado (`Administrador` o `Profesor`) |
| **Tipo** | Primario, soporte |
| **Nivel** | Objetivo de usuario (User-Goal Level) |

### Descripción del caso de uso

El caso de uso modela el acceso inicial al sistema desde el contexto previo a la autenticación (`SESION_CERRADA`):

1. **Flujo Principal (Credenciales válidas):**
   * El `UsuarioNoLogueado` solicita iniciar sesión.
   * El sistema presenta el formulario de acceso y permite introducir usuario y contraseña, así como solicitar iniciar sesión.
   * El `UsuarioNoLogueado` introduce su usuario y contraseña y solicita iniciar sesión.
   * El sistema valida las credenciales y presenta el cuadro de mando del laboratorio (`SISTEMA_DISPONIBLE`) habilitando únicamente las capacidades correspondientes al rol autenticado (`Administrador` con acceso completo de operación e infraestructura, o `Profesor` restringido a operación docente y energía).

2. **Flujos Alternativos y Excepcionales:**
   * **Campos vacíos o formato inválido:** Si el operador solicita iniciar sesión dejando campos vacíos o con formato no válido, el sistema presenta un aviso solicitando completar los datos de acceso y mantiene al usuario en `SESION_CERRADA`.
   * **Credenciales incorrectas o usuario no autorizado:** Si el usuario o la contraseña no son válidos o carecen de rol autorizado, el sistema presenta un mensaje de error de autenticación y mantiene el contexto `SESION_CERRADA`.

### Conversación detallada

#### Flujo principal (Credenciales válidas)

| Actor | Acción | Sistema | Respuesta |
| :--- | :--- | :--- | :--- |
| **UsuarioNoLogueado** | solicita iniciar sesión |||
|| **Sistema** | presenta | • formulario de acceso al panel |
|| **Sistema** | permite introducir | • usuario<br>• contraseña |
|| **Sistema** | permite solicitar | • iniciar sesión |
| **UsuarioNoLogueado** | introduce | • usuario<br>• contraseña ||
| **UsuarioNoLogueado** | solicita iniciar sesión |||
|| **Sistema** | presenta | • cuadro de mando del laboratorio acorde al rol autenticado |

#### Flujo alternativo 1 (Campos vacíos o formato inválido)

| Actor | Acción | Sistema | Respuesta |
| :--- | :--- | :--- | :--- |
| **UsuarioNoLogueado** | introduce | • usuario<br>• contraseña ||
| **UsuarioNoLogueado** | solicita iniciar sesión |||
|| **Sistema** | presenta | • aviso solicitando completar los datos de acceso |

#### Flujo alternativo 2 (Credenciales incorrectas o usuario no autorizado)

| Actor | Acción | Sistema | Respuesta |
| :--- | :--- | :--- | :--- |
| **UsuarioNoLogueado** | introduce | • usuario<br>• contraseña ||
| **UsuarioNoLogueado** | solicita iniciar sesión |||
|| **Sistema** | presenta | • mensaje de error de autenticación |

### Precondiciones
* El usuario accede al sistema sin sesión activa (`SESION_CERRADA`) bajo el rol `UsuarioNoLogueado`.

### Postcondiciones
* La sesión queda iniciada y el usuario transiciona a `SISTEMA_DISPONIBLE` bajo el rol `Administrador` o `Profesor`.

### Referencias
* **Diagramas de contexto (Admin y Profesor):**
  * `SESION_CERRADA --> SISTEMA_DISPONIBLE : iniciarSesion()`
* **Modelo del dominio:** Ninguno (la gestión de roles de acceso se confina a la frontera del sistema según `ADR-001`).
* **Decisiones arquitectónicas:**
  * [ADR-001: Justificación y Acotamiento de Acciones, Trazabilidad y Rol Administrador](../../../../docs/adr/ADR-001-acotamiento-acciones-trazabilidad.md)
