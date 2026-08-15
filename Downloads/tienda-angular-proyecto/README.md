# 🛒 Tienda Angular

Proyecto desarrollado con **Angular CLI** como parte de la Actividad 1: creación de un proyecto Angular, generación de componentes iniciales y preparación de la estructura para una futura conexión con un backend en **TypeScript/Node.js**.

---

## 📋 Descripción

Aplicación de ejemplo tipo tienda en línea que muestra un encabezado de navegación, una vista de inicio y un listado de productos presentado en tarjetas animadas. El proyecto está organizado siguiendo buenas prácticas de Angular (módulos, componentes, servicios y modelos) y ya cuenta con la base necesaria para consumir una API REST en el futuro.

---

## 🚀 Tecnologías utilizadas

- Angular 18
- Angular CLI
- TypeScript
- HTML5 / CSS3 (animaciones y diseño responsivo)
- RxJS

---

## 📁 Estructura del proyecto

src/
├── app/
│   ├── app.module.ts            → Módulo raíz (declara componentes, importa HttpClientModule)
│   ├── app.component.ts/html    → Componente raíz, incluye Header y Home
│   ├── app-routing.module.ts    → Configuración de rutas
│   ├── components/
│   │   ├── header/              → 🧭 Encabezado y navegación
│   │   ├── home/                → 🏠 Vista de inicio
│   │   └── producto/            → 🛍️ Listado de productos (tarjetas)
│   ├── services/
│   │   ├── api-config.service.ts → 🔗 URL base y endpoints del backend
│   │   └── product.service.ts    → 📡 Comunicación (futura) con el backend
│   └── models/
│       └── product.model.ts      → 📦 Interfaz Product
└── environments/
    ├── environment.ts             → apiUrl de producción
    └── environment.development.ts → apiUrl de desarrollo (localhost:3000)

---

## ⚙️ Instalación y ejecución

### 1. Requisitos previos

Node.js instalado (v18 o superior recomendado). Angular CLI instalado globalmente (opcional, se puede usar con npx).

npm install -g @angular/cli

### 2. Entrar a la carpeta del proyecto

cd tienda-angular-proyecto

### 3. Instalar dependencias

npm install

### 4. Levantar el servidor de desarrollo

ng serve

o si no tienes Angular CLI instalado globalmente:

npx ng serve

### 5. Abrir en el navegador

http://localhost:4200

---

## 🧩 Componentes principales

**HeaderComponent** → Encabezado con logo y menú de navegación (Inicio, Productos, Contacto).

**HomeComponent** → Vista de bienvenida que incluye el listado de productos.

**ProductoComponent** → Muestra los productos en tarjetas horizontales con animaciones, categoría, calificación por estrellas, stock disponible y botón de compra.

---

## 🔌 Preparación para el backend (Node.js/TypeScript)

El proyecto ya está organizado para conectarse a una API REST desarrollada en Node.js/Express:

- **ApiConfigService**: centraliza la URL base y los endpoints (/products, /users, etc.).
- **ProductService**: contiene el método getProducts(). Actualmente devuelve datos de prueba (mock) mediante RxJS; la llamada real con HttpClient ya está escrita y comentada, lista para activarse cuando el backend esté disponible.
- **environments/**: define apiUrl según el entorno → Desarrollo: http://localhost:3000/api | Producción: https://api.mi-tienda.com/api
- **HttpClientModule**: ya importado en AppModule.

Cuando el backend esté listo, solo hay que descomentar la llamada HTTP en product.service.ts y ajustar la URL en los archivos de environments.

---

## 🎨 Características visuales

- 🎴 Tarjetas de producto con animación de entrada (fadeInUp) y efecto hover.
- ⭐ Sistema de calificación con estrellas.
- 🔥 Indicador de stock bajo / disponible.
- 📱 Diseño responsivo con flex-wrap, sin necesidad de scroll horizontal en pantallas normales.

---

## 👤 Autor

Proyecto realizado por **Mario Cifuentes** como parte de la Actividad 1 de taller