# Plan de Implementación - Frontend

## Historia de Usuario: Añadir Candidato al Sistema ATS

### Objetivo
Desarrollar la interfaz de usuario para que los reclutadores puedan añadir candidatos al sistema ATS de manera intuitiva y eficiente.

## Checklist de Implementación

### 1. Configuración Inicial
- [ ] Instalar dependencias necesarias:
  - [ ] `axios` para peticiones HTTP
  - [ ] `react-hook-form` para manejo de formularios
  - [ ] `react-router-dom` para navegación (si no existe)
- [ ] Crear estructura de componentes en `frontend/src/components/`
- [ ] Crear estructura de páginas en `frontend/src/pages/`
- [ ] Configurar constantes de API en `frontend/src/config/`

### 2. Estructura de Archivos
- [ ] Crear directorio `frontend/src/components/`
- [ ] Crear directorio `frontend/src/pages/`
- [ ] Crear directorio `frontend/src/hooks/`
- [ ] Crear directorio `frontend/src/types/`
- [ ] Crear directorio `frontend/src/config/`
- [ ] Crear directorio `frontend/src/utils/`

### 3. Tipos TypeScript
- [ ] Crear `frontend/src/types/candidate.ts`:
  - [ ] Interface para datos del formulario
  - [ ] Interface para respuesta de la API
  - [ ] Tipos para estados de loading y errores

### 4. Configuración de API
- [ ] Crear `frontend/src/config/api.ts`:
  - [ ] Configuración base de axios
  - [ ] URL del backend (http://localhost:3010)
  - [ ] Interceptores para manejo de errores

### 5. Hook Personalizado para API
- [ ] Crear `frontend/src/hooks/useCandidates.ts`:
  - [ ] Hook para crear candidato
  - [ ] Manejo de estados (loading, error, success)
  - [ ] Función para reset de estados

### 6. Componente Dashboard Principal
- [ ] Crear `frontend/src/pages/Dashboard.tsx`:
  - [ ] Layout principal del dashboard
  - [ ] Botón prominente "Añadir Candidato"
  - [ ] Navegación hacia formulario de candidato
  - [ ] Diseño responsive

### 7. Componente Formulario de Candidato
- [ ] Crear `frontend/src/components/CandidateForm.tsx`:
  - [ ] Formulario con todos los campos obligatorios:
    - [ ] Nombre (input text)
    - [ ] Apellido (input text)
    - [ ] Correo electrónico (input email)
    - [ ] Teléfono (input tel)
    - [ ] Dirección (textarea)
    - [ ] Educación (textarea)
    - [ ] Experiencia laboral (textarea)
  - [ ] Campo de carga de archivo para CV
  - [ ] Botones de envío y cancelar

### 8. Validaciones del Formulario
- [ ] Implementar validaciones en tiempo real:
  - [ ] Campos obligatorios no vacíos
  - [ ] Formato válido de email
  - [ ] Validación de archivo CV (PDF/DOCX, máx 5MB)
  - [ ] Mensajes de error específicos por campo

### 9. Componente de Carga de Archivos
- [ ] Crear `frontend/src/components/FileUpload.tsx`:
  - [ ] Drag & drop para archivos
  - [ ] Validación de tipo de archivo
  - [ ] Preview del archivo seleccionado
  - [ ] Indicador de progreso
  - [ ] Botón para remover archivo

### 10. Manejo de Estados y Feedback
- [ ] Crear `frontend/src/components/MessageAlert.tsx`:
  - [ ] Componente para mensajes de éxito
  - [ ] Componente para mensajes de error
  - [ ] Auto-hide después de unos segundos
- [ ] Estados de loading durante envío
- [ ] Disable del formulario mientras se procesa

### 11. Página de Añadir Candidato
- [ ] Crear `frontend/src/pages/AddCandidate.tsx`:
  - [ ] Layout de la página
  - [ ] Breadcrumb de navegación
  - [ ] Integración del formulario
  - [ ] Manejo de redirección después de éxito

### 12. Utilidades de Validación
- [ ] Crear `frontend/src/utils/validation.ts`:
  - [ ] Función para validar email
  - [ ] Función para validar archivo
  - [ ] Función para validar campos requeridos
  - [ ] Constantes de mensajes de error

### 13. Estilos y Accesibilidad
- [ ] Crear estilos CSS para:
  - [ ] Formulario responsive
  - [ ] Estados de error y éxito
  - [ ] Componente de carga de archivos
  - [ ] Dashboard principal
- [ ] Implementar atributos de accesibilidad:
  - [ ] Labels apropiados
  - [ ] ARIA attributes
  - [ ] Navegación por teclado
  - [ ] Contraste de colores adecuado

### 14. Integración y Testing
- [ ] Actualizar `frontend/src/App.tsx`:
  - [ ] Configurar enrutamiento
  - [ ] Importar componentes principales
- [ ] Crear test básico en `frontend/src/tests/CandidateForm.test.tsx`
- [ ] Probar flujo completo de usuario

## Estructura de Archivos Resultante

```
frontend/src/
├── App.tsx
├── components/
│   ├── CandidateForm.tsx
│   ├── FileUpload.tsx
│   └── MessageAlert.tsx
├── pages/
│   ├── Dashboard.tsx
│   └── AddCandidate.tsx
├── hooks/
│   └── useCandidates.ts
├── types/
│   └── candidate.ts
├── config/
│   └── api.ts
├── utils/
│   └── validation.ts
└── tests/
    └── CandidateForm.test.tsx
```

## Flujo de Usuario

1. **Dashboard**: Usuario ve botón "Añadir Candidato"
2. **Navegación**: Click lleva a página de formulario
3. **Formulario**: Usuario llena campos obligatorios
4. **Validación**: Validaciones en tiempo real
5. **Archivo**: Usuario carga CV (opcional)
6. **Envío**: Submit con loading state
7. **Feedback**: Mensaje de éxito o error
8. **Redirección**: Vuelta al dashboard si éxito

## Componentes Principales

### CandidateForm.tsx
```tsx
interface CandidateFormData {
  name: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  education: string;
  workExperience: string;
  cv?: File;
}
```

### Dashboard.tsx
```tsx
// Botón principal para añadir candidato
<button 
  className="add-candidate-btn"
  onClick={() => navigate('/add-candidate')}
>
  + Añadir Candidato
</button>
```

## Comandos de Ejecución

```bash
cd frontend
npm install axios react-hook-form react-router-dom
npm install --save-dev @types/react-router-dom
npm start    # Para desarrollo
npm test     # Para ejecutar tests
npm run build # Para producción
```

## Validaciones Implementadas

- **Email**: Formato válido usando regex
- **Campos requeridos**: Todos los campos obligatorios
- **Archivo CV**: 
  - Tipos: PDF, DOCX únicamente
  - Tamaño: Máximo 5MB
  - Opcional pero recomendado
- **UX**: Mensajes claros y no intrusivos

## Características de Accesibilidad

- **Keyboard Navigation**: Todos los elementos navegables
- **Screen Readers**: Labels y ARIA attributes
- **Color Contrast**: Cumple WCAG 2.1 AA
- **Error Messages**: Asociados a campos específicos
- **Focus Management**: Indicadores visuales claros

## Notas Importantes

- **MVP Focus**: Solo funcionalidad de creación según criterios de aceptación
- **Responsive Design**: Funciona en móvil, tablet y desktop
- **User Experience**: Flujo intuitivo sin curva de aprendizaje
- **Error Handling**: Feedback claro para todos los escenarios
- **Performance**: Carga de archivos optimizada