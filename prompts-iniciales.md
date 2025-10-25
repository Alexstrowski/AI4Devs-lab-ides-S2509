## Prompt 1 - Historia de Usuario: Añadir Candidato al Sistema

### Descripción

Eres un senior software developer y debemos implementar la siguiente historia:

**Como reclutador,**  
**Quiero tener la capacidad de añadir nuevos candidatos al sistema ATS,**  
**Para poder gestionar sus datos y procesos de selección de manera eficiente.**

### Criterios de Aceptación

#### 1. Acceso a la función

- Debe existir un botón o enlace claramente visible en el dashboard principal del reclutador que permita añadir un nuevo candidato.

#### 2. Formulario de registro

Al seleccionar la opción de añadir candidato, se mostrará un formulario con los siguientes campos obligatorios:

- Nombre
- Apellido
- Correo electrónico
- Teléfono
- Dirección
- Educación
- Experiencia laboral

#### 3. Validación de datos

El formulario debe validar la información antes de enviarla:

- El correo electrónico debe tener un formato válido
- Los campos obligatorios no deben quedar vacíos

#### 4. Carga de documentos

- El reclutador podrá cargar el CV del candidato en formato PDF o DOCX

#### 5. Confirmación de registro

- Tras enviar el formulario correctamente, el sistema mostrará un mensaje de confirmación indicando que el candidato fue añadido exitosamente

#### 6. Manejo de errores

- En caso de error (por ejemplo, un fallo de conexión con el servidor), el sistema debe mostrar un mensaje informativo y claro para el usuario

#### 7. Compatibilidad y accesibilidad

- La funcionalidad debe ser usable desde distintos dispositivos y navegadores, cumpliendo con buenas prácticas de accesibilidad

### Tarea

Genera en la carpeta `docs` 3 archivos markdown con los planes de implementación para:

1. Configuración de base de datos (crear el modelo de datos, definir las entidades y ejecutar las migraciones en PostgreSQL, etc)
2. Backend
3. Frontend

Cada plan debe estar en forma de checklist para implementarlo paso a paso.

### Notas de Diseño

- La interfaz debe ser intuitiva y fácil de usar, reduciendo la curva de aprendizaje para nuevos reclutadores
- Se recomienda integrar autocompletado para los campos de educación y experiencia laboral, aprovechando datos preexistentes en el sistema

**Nota importante:** Debes definir el plan de lo que se pide en la historia de usuario sin agregar cosas que no estén definidas y sin hacer sobreingeniería ya que es un MVP.

## Prompt 2 - Implementación de Base de Datos

Comencemos implementando el `@docs/database-implementation-plan.md`

## Prompt 3 - Implementación de Backend

Ahora implementemos el `@docs/backend-implementation-plan.md`

## Prompt 4 - Implementación de Frontend

Implementemos el plan del frontend

## Prompt 5 - Variables de entorno

Finalmente hay que configurar las variables de entorno. Hay que crear un archivo .env y enlazarlo con nuestro docker-compose. Las variables por definir serian POSTGRES_PASSWORD, POSTGRES_USER y POSTGRES_DB
