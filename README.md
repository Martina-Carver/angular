# angular-template
Angular project template

# Flowchart
This flowchart outlines the frontend logic for an Angular application that includes CRUD operations for employee, company, and project entities.

```mermaid
flowchart TD
    A[Inicio] --> B[Login]
    B --> C{¿Usuario válido?}
    C -->|No| B
    C -->|Sí| D{¿Rol del usuario?}
    D -->|Admin| E[Panel de Administración]
    D -->|User| F[Panel de Usuario]

    %% Flujo para Admin
    E --> G[Gestión de Empleados]
    G --> J[Crear Empleado]
    G --> K[Ver Empleados]
    G --> L[Editar Empleado]
    G --> M[Eliminar Empleado]

    E --> H[Gestión de Empresas]
    H --> N[Crear Empresa]
    H --> O[Ver Empresas]
    H --> P[Editar Empresa]
    H --> Q[Eliminar Empresa]

    E --> I[Gestión de Proyectos]
    I --> R[Crear Proyecto]
    I --> S[Ver Proyectos]
    I --> T[Editar Proyecto]
    I --> U[Eliminar Proyecto]

    %% Flujo para User
    F --> V[Ver Empleados]
    F --> W[Ver Empresas]
    F --> X[Ver Proyectos]

    %% Registro de Empleado (Create del CRUD)
    B --> Y[Registro de Empleado]
    Y --> Z{¿Registro exitoso?}
    Z -->|No| Y
    Z -->|Sí| B
```







# AngularTemplate

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.1.2.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
