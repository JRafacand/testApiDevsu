# Demoblaze REST API tests with Cypress

Proyecto de pruebas automatizadas para los servicios REST de Demoblaze usando Cypress.

## Que cubre

- Signup: `https://api.demoblaze.com/signup`
- Login: `https://api.demoblaze.com/login`
- Caso 1: crear un nuevo usuario en signup
- Caso 2: intentar crear un usuario ya existente
- Caso 3: usuario y password correctos en login
- Caso 4: usuario y password incorrectos en login

## Requisitos

- Node.js instalado
- Dependencias instaladas con `npm install`

## Instalar dependencias

```bash
npm install
```

Opcional para entorno CI o instalacion limpia desde lockfile:

```bash
npm ci
```

## Dependencias del proyecto

- `cypress` ^13.17.0
- `cypress-mochawesome-reporter` ^4.0.2

## Ejecutar las pruebas

```bash
npm test
```

Tambien puedes ejecutar directamente:

```bash
npm run cypress:run
```

## Evidencia generada

Cada ejecucion guarda la entrada y la salida en `cypress/results/` en formato JSON.

## Resultados observados en la ejecucion real

- Signup de usuario nuevo: `200 OK`, body vacio.
- Intento de signup con usuario existente: `200 OK` con `{"errorMessage":"This user already exist."}`.
- Login con credenciales correctas: `200 OK` con `Auth_token: ...`.
- Login con credenciales incorrectas: `200 OK` con `{"errorMessage":"User does not exist."}`.

## Nota importante

En estos endpoints, Demoblaze responde con HTTP 200 incluso cuando el body contiene un mensaje de error. Por eso las pruebas registran y validan tanto el status como el contenido de la respuesta.

## Reporte de pruebas

Después de ejecutar las pruebas, se genera un reporte en `cypress/reports/demoblaze-api-report.html` que contiene un resumen visual de los resultados.
