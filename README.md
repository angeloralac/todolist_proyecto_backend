# ToDoList Backend

Backend en Node.js generado con Express Generator. 

## Requisitos

- Node.js 18 o superior
- npm 

## Tecnologías usadas

- Node.js
- Express 5.2.1


## Instalación

Desde la raíz del proyecto:

```bash
npm install
```

Esto instalará todas las dependencias definidas en `package.json`.

## Ejecución local

Inicia el servidor con:

```bash
npm start
```

Luego abre en el navegador:

```text
http://localhost:3000
```

## Configuración de puerto

Para ejecutar en un puerto diferente:

```bash
PORT=4000 npm start
```

## Scripts disponibles

- `npm start` - arranca el servidor usando `node ./bin/www`

## Estructura principal

- `app.js` - configuración de Express
- `bin/www` - script de arranque
- `routes/` - rutas de la aplicación
- `views/` - plantillas Jade
- `public/` - recursos estáticos

## Notas

- El proyecto usa Express Generator, por lo que la estructura de archivos es la estándar de un scaffold de Express.
- `npm install` es suficiente para preparar el proyecto antes de ejecutar `npm start`.



