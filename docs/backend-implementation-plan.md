# Plan de Implementación - Backend

## Historia de Usuario: Añadir Candidato al Sistema ATS

### Objetivo
Desarrollar la API REST necesaria para gestionar candidatos, incluyendo endpoints para crear, validar datos y manejar carga de archivos CV.

## Checklist de Implementación

### 1. Configuración Inicial del Servidor
- [ ] Instalar dependencias necesarias:
  - [ ] `multer` para manejo de archivos
  - [ ] `cors` para permitir requests del frontend
  - [ ] `express-validator` para validaciones
  - [ ] `helmet` para seguridad básica
- [ ] Actualizar `backend/src/index.ts` para incluir middleware básico
- [ ] Configurar CORS para permitir requests desde localhost:3000
- [ ] Agregar middleware para parsing de JSON y form-data

### 2. Estructura de Archivos
- [ ] Crear directorio `backend/src/routes/`
- [ ] Crear directorio `backend/src/controllers/`
- [ ] Crear directorio `backend/src/middleware/`
- [ ] Crear directorio `backend/src/types/`
- [ ] Crear directorio `backend/uploads/` para almacenar CVs

### 3. Middleware de Validación
- [ ] Crear `backend/src/middleware/validation.ts`:
  - [ ] Validador para email válido
  - [ ] Validador para campos obligatorios no vacíos
  - [ ] Validador para tipos de archivo CV (PDF, DOCX)
  - [ ] Validador para tamaño máximo de archivo

### 4. Controlador de Candidatos
- [ ] Crear `backend/src/controllers/candidateController.ts`:
  - [ ] Función `createCandidate` para crear nuevo candidato
  - [ ] Función `getCandidates` para listar candidatos (para validaciones)
  - [ ] Manejo de errores específicos (email duplicado, etc.)
  - [ ] Integración con Prisma Client

### 5. Rutas de la API
- [ ] Crear `backend/src/routes/candidates.ts`:
  - [ ] `POST /api/candidates` - Crear candidato con CV opcional
  - [ ] Configurar multer para manejar upload de archivos
  - [ ] Aplicar middleware de validación
  - [ ] Conectar con controladores

### 6. Manejo de Archivos
- [ ] Configurar multer para:
  - [ ] Almacenar archivos en `backend/uploads/`
  - [ ] Validar tipos de archivo (PDF, DOCX)
  - [ ] Limitar tamaño de archivo (5MB máximo)
  - [ ] Generar nombres únicos para evitar conflictos

### 7. Manejo de Errores
- [ ] Crear `backend/src/middleware/errorHandler.ts`:
  - [ ] Manejo de errores de validación
  - [ ] Manejo de errores de base de datos
  - [ ] Manejo de errores de archivo
  - [ ] Respuestas consistentes con códigos HTTP apropiados

### 8. Tipos TypeScript
- [ ] Crear `backend/src/types/candidate.ts`:
  - [ ] Interface para datos de entrada del candidato
  - [ ] Interface para respuesta de la API
  - [ ] Tipos para errores de validación

### 9. Integración y Testing
- [ ] Actualizar el archivo principal `index.ts`:
  - [ ] Importar y usar las nuevas rutas
  - [ ] Aplicar middleware globales
  - [ ] Configurar manejo de errores
- [ ] Crear test básico en `backend/src/tests/candidate.test.ts`
- [ ] Probar endpoints con herramientas como Postman/curl

## Estructura de Archivos Resultante

```
backend/src/
├── index.ts
├── controllers/
│   └── candidateController.ts
├── routes/
│   └── candidates.ts
├── middleware/
│   ├── validation.ts
│   └── errorHandler.ts
├── types/
│   └── candidate.ts
└── tests/
    └── candidate.test.ts
backend/uploads/
```

## Endpoints de la API

### POST /api/candidates
```json
// Request (multipart/form-data)
{
  "name": "Juan",
  "lastName": "Pérez",
  "email": "juan.perez@email.com",
  "phone": "+1234567890",
  "address": "Calle 123, Ciudad",
  "education": "Ingeniero en Sistemas",
  "workExperience": "5 años como desarrollador",
  "cv": [archivo PDF/DOCX]
}

// Response Success (201)
{
  "success": true,
  "message": "Candidato añadido exitosamente",
  "data": {
    "id": 1,
    "name": "Juan",
    "lastName": "Pérez",
    "email": "juan.perez@email.com",
    "createdAt": "2024-01-01T10:00:00Z"
  }
}

// Response Error (400)
{
  "success": false,
  "message": "Error de validación",
  "errors": [
    {
      "field": "email",
      "message": "Email ya existe en el sistema"
    }
  ]
}
```

## Comandos de Ejecución

```bash
cd backend
npm install multer cors express-validator helmet
npm install --save-dev @types/multer
npm run dev  # Para probar durante desarrollo
npm test     # Para ejecutar tests
```

## Validaciones Implementadas

- **Email**: Formato válido y único en sistema
- **Campos obligatorios**: No pueden estar vacíos
- **Archivo CV**: 
  - Tipos permitidos: PDF, DOCX
  - Tamaño máximo: 5MB
  - Opcional (puede enviarse después)
- **Seguridad**: Sanitización de inputs y validación de tipos

## Notas Importantes

- **MVP Focus**: Solo funcionalidad de creación según historia de usuario
- **Seguridad**: Validación exhaustiva sin comprometer simplicidad
- **Error Handling**: Mensajes claros para el frontend
- **Escalabilidad**: Estructura preparada para funcionalidades futuras