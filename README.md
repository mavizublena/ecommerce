# E-commerce Full Stack

Proyecto de comercio electrónico desarrollado durante mi formación como Full Stack Developer, con integración entre frontend, backend y base de datos.

## Tecnologías utilizadas

### Frontend
- HTML5
- CSS3
- JavaScript
- React
- Vite

### Backend
- Node.js
- Express
- API REST
- Joi
- Dotenv

### Base de datos
- MongoDB
- MongoDB Atlas

### Control de versiones
- Git
- GitHub

## Funcionalidades

- Visualización del catálogo de productos.
- Alta, modificación y eliminación de productos (CRUD).
- Validación de datos.
- Incorporación y eliminación de productos del carrito de compras.
- Persistencia del carrito mediante LocalStorage.
- Integración del frontend con el backend mediante API REST.
- Persistencia de productos en MongoDB.
- Navegación entre las diferentes secciones de la aplicación.
- Diseño de interfaz mediante componentes de React.

## Arquitectura del proyecto

El backend cuenta con una arquitectura organizada en capas:

- Controladores.
- Servicios.
- Modelos.
- DAOs (Data Access Objects).
- Rutas.
- Validaciones.

Se implementan los patrones de diseño Factory y DAO, permitiendo seleccionar diferentes modos de persistencia mediante variables de entorno.

### Modos de persistencia

| Modo | Descripción |
|---|---|
| MEM | Persistencia en memoria. |
| FILE | Persistencia mediante archivos JSON. |
| MONGODB | Persistencia en base de datos MongoDB. |

## Estructura del proyecto

```text
ecommerce/
├── Backend/
│   ├── controlador/
│   ├── model/
│   ├── public/
│   ├── router/
│   ├── servicio/
│   ├── config.js
│   ├── index.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── componentes/
│   │   ├── hooks/
│   │   └── servicios/
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/mavizublena/ecommerce.git
cd ecommerce
```

### 2. Configurar el backend

```bash
cd Backend
npm install
```

Para utilizar MongoDB, crear un archivo `.env` dentro de la carpeta `Backend` con las siguientes variables de entorno:

```env
PORT=8080
MODO_PERSISTENCIA_PRODUCTOS=MONGODB
MODO_PERSISTENCIA_PEDIDOS=MONGODB
STRCNX=tu_cadena_de_conexion
BASE=nombre_de_la_base_de_datos
```

El archivo `.env` se encuentra excluido del control de versiones mediante `.gitignore` para proteger las credenciales de acceso a la base de datos.

Iniciar el servidor:

```bash
npm start
```

El backend estará disponible en:

http://localhost:8080

### 3. Configurar el frontend

Desde una nueva terminal, ubicada en la raíz del proyecto:

```bash
cd frontend
npm install
npm start
```

## Compilación del frontend

Desde la carpeta `frontend`, ejecutar:

```bash
npm run build
```

Este comando genera la carpeta `dist` con la versión compilada de la aplicación.

Para actualizar la versión servida por el backend, copiar el contenido de `dist` dentro de `Backend/public`, reemplazando la compilación anterior.

## Ejecución de la versión compilada

El backend incluye una versión compilada del frontend, lo que permite ejecutar la aplicación completa sin iniciar el servidor de desarrollo de Vite.

Desde la carpeta `Backend`, ejecutar:

```bash
npm start
```

Acceder a la aplicación desde:

http://localhost:8080

## Pruebas funcionales

Se realizaron pruebas manuales para verificar:

- Visualización del catálogo de productos.
- Alta, modificación y eliminación de productos.
- Funcionamiento del carrito de compras.
- Persistencia de los datos.
- Navegación entre las diferentes secciones.
- Visualización de imágenes.
- Integración entre frontend, backend y base de datos.
- Funcionamiento de la versión compilada.

## Estado del proyecto

Proyecto funcional con gestión de productos, carrito de compras e integración con MongoDB.

La generación y confirmación de pedidos queda pendiente de implementación.

## Autora

María Victoria Zublena.

Proyecto desarrollado durante mi formación en desarrollo Full Stack, con acompañamiento docente.

Posteriormente reorganizado, actualizado y documentado para su incorporación a mi portfolio profesional