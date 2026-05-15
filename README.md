# Contacts Angular

ContactsAngular es una aplicación de gestión de contactos desarrollada con Angular 21. Su diseño combina una interfaz modular, validación avanzada de formularios y persistencia local para habilitar un flujo de trabajo consistente y escalable.

## Descripción

El proyecto carga una lista de contactos inicial desde un archivo JSON que emula una API, y permite la gestión completa de cada registro: creación, edición, visualización y eliminación. La solución está construida con componentes reutilizables y servicios que separan la lógica de presentación de la lógica de datos.

## Alcance

- Carga inicial de contactos desde `src/assets/data/contacts.json`.
- Visualización de contactos en una lista filtrable.
- Creación y edición de contactos con formularios reactivos.
- Persistencia de cambios en `localStorage`.
- Soporte para múltiples números de teléfono por contacto.
- Cancelación de modificaciones antes de guardar.

## Funcionalidades clave

- Búsqueda de contactos por nombre, apellido o correo electrónico.
- Formulario reactivo con validaciones para nombre, apellido, correo y teléfonos.
- Gestión dinámica de números telefónicos: agregar y eliminar entradas.
- Persistencia automática de contactos en el navegador.
- Arquitectura basada en componentes modulables.

## Arquitectura

La aplicación está estructurada en capas claras:

- Componentes de presentación reutilizables.
- Servicios inyectables para acceso a datos y persistencia.
- Modelo de datos tipado en TypeScript.

### Componentes principales

- `src/app/pages/contacts.ts` - Página principal que orquesta la interfaz.
- `src/app/components/organisms/form/form.component.ts` - Formulario para crear y editar contactos.
- `src/app/components/organisms/modal/modal.component.ts` - Modal para despliegue del formulario.
- `src/app/components/organisms/list/list.component.ts` - Componente de lista de contactos.
- `src/app/components/organisms/header/header.component.ts` - Encabezado con acciones de la aplicación.
- `src/app/components/organisms/card/card.component.ts` - Tarjeta de detalle de contacto.

### Servicios

- `src/app/services/contact-api.service.ts` - Simula una API local alimentada desde JSON.
- `src/app/services/contact.service.ts` - Gestiona la carga, el estado y las operaciones CRUD de contactos.
- `src/app/services/local-storage.service.ts` - Administra la persistencia en `localStorage`.

### Modelo de datos

- `src/app/models/contact.model.ts` - Define la interfaz `Contact` y el tipo `ContactFormMode`.

## Flujo de datos

1. La aplicación solicita la lista de contactos al iniciar.
2. El servicio verifica si existen datos almacenados en `localStorage`.
3. Si no existen datos previos, se carga el JSON inicial de `assets/data/contacts.json`.
4. Las operaciones de creación, actualización y eliminación se reflejan en el estado interno y en `localStorage`.
5. El formulario valida los campos antes de emitir los datos.

## Requisitos del entorno

- Node.js compatible con npm 11.
- Angular CLI 21.2.11.
- Navegador con soporte para `localStorage`.

## Instalación

Instale las dependencias del proyecto:

```bash
npm install
```

## Ejecución

Inicie la aplicación en modo desarrollo:

```bash
npm start
```

Acceda a la aplicación en `http://localhost:4200/`.

## Comandos disponibles

- `npm start` - Inicia el servidor de desarrollo.
- `ng serve` - Alternativa para ejecutar la aplicación.
- `ng build` - Compila la aplicación para producción.
- `ng test` - Ejecuta las pruebas unitarias.
- `ng e2e` - Ejecuta pruebas end-to-end cuando estén configuradas.

## Observaciones

- Los datos iniciales se cargan desde `src/assets/data/contacts.json` durante la primera ejecución.
- Todos los cambios se sincronizan automáticamente con `localStorage`.
- El formulario reactivo permite cancelar la edición sin aplicar cambios.
- La estructura de componentes está diseñada para facilitar la reutilización y el mantenimiento.
