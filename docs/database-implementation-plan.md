# Plan de Implementación - Base de Datos

## Historia de Usuario: Añadir Candidato al Sistema ATS

### Objetivo
Crear el modelo de datos necesario para gestionar candidatos en el sistema ATS, incluyendo sus datos personales, educación, experiencia laboral y documentos asociados.

## Checklist de Implementación

### 1. Análisis del Modelo de Datos
- [ ] Revisar el schema actual de Prisma (`backend/prisma/schema.prisma`)
- [ ] Identificar campos obligatorios según criterios de aceptación
- [ ] Definir tipos de datos apropiados para cada campo
- [ ] Establecer restricciones y validaciones a nivel de base de datos

### 2. Creación del Modelo Candidate
- [ ] Agregar modelo `Candidate` al schema de Prisma con los siguientes campos obligatorios:
  - [ ] `id` (Int, @id, @default(autoincrement()))
  - [ ] `name` (String, no nulo)
  - [ ] `lastName` (String, no nulo) 
  - [ ] `email` (String, @unique, no nulo)
  - [ ] `phone` (String, no nulo)
  - [ ] `address` (String, no nulo)
  - [ ] `education` (String, no nulo)
  - [ ] `workExperience` (String, no nulo)
  - [ ] `createdAt` (DateTime, @default(now()))
  - [ ] `updatedAt` (DateTime, @updatedAt)

### 3. Gestión de Documentos
- [ ] Agregar campos para manejo de CV:
  - [ ] `cvFileName` (String?, opcional)
  - [ ] `cvFilePath` (String?, opcional)
  - [ ] `cvFileSize` (Int?, opcional)
  - [ ] `cvMimeType` (String?, opcional)

### 4. Validaciones a Nivel de Base de Datos
- [ ] Configurar constraint de email único
- [ ] Definir longitudes máximas para campos de texto
- [ ] Establecer índices para optimizar búsquedas

### 5. Generación y Ejecución de Migraciones
- [ ] Ejecutar `npm run prisma:generate` para generar el cliente
- [ ] Crear migración con `npx prisma migrate dev --name add-candidate-model`
- [ ] Verificar que la migración se aplique correctamente
- [ ] Confirmar que las tablas se crean en PostgreSQL

### 6. Validación del Modelo
- [ ] Revisar el esquema generado en la base de datos
- [ ] Verificar que todos los campos estén correctamente tipados
- [ ] Confirmar que las restricciones están aplicadas
- [ ] Probar inserción manual de datos de prueba

### 7. Actualización de Variables de Entorno
- [ ] Verificar que DATABASE_URL esté configurada correctamente
- [ ] Confirmar conexión a PostgreSQL en localhost:5432
- [ ] Validar credenciales (LTIdbUser/D1ymf8wyQEGthFR1E9xhCq)

## Estructura Final del Modelo

```prisma
model Candidate {
  id             Int      @id @default(autoincrement())
  name           String
  lastName       String
  email          String   @unique
  phone          String
  address        String
  education      String
  workExperience String
  cvFileName     String?
  cvFilePath     String?
  cvFileSize     Int?
  cvMimeType     String?
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt
}
```

## Comandos de Ejecución

```bash
cd backend
npm run prisma:generate
npx prisma migrate dev --name add-candidate-model
npx prisma studio  # Para verificar visualmente los cambios
```

## Notas Importantes

- **MVP Focus**: Solo incluir campos estrictamente necesarios según la historia de usuario
- **Extensibilidad**: El modelo permite agregar funcionalidades futuras sin breaking changes
- **Seguridad**: El email único previene duplicados
- **Flexibilidad**: Los campos de CV son opcionales para permitir candidatos sin documento inicial