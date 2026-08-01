# 🍽️ GourmetOS — Plataforma SaaS White-Label para Restaurantes

[![Stack](https://img.shields.io/badge/Stack-React%20%7C%20Node.js%20%7C%20TypeScript-blue.svg)](https://react.dev)
[![ORM](https://img.shields.io/badge/ORM-Prisma-0C344B.svg)](https://www.prisma.io)
[![Styling](https://img.shields.io/badge/Styling-Tailwind%20CSS-38BDF8.svg)](https://tailwindcss.com)
[![Auth](https://img.shields.io/badge/Auth-JWT%20(httpOnly)-rose.svg)](https://jwt.io)

**GourmetOS** es una plataforma SaaS de marca blanca ("White-Label") desarrollada para restaurantes. Permite personalizar completamente la identidad visual (colores corporativos, logotipo y datos del negocio) en tiempo real, ofreciendo una experiencia cliente elegante y un robusto panel de administración (Backoffice).

---

## 🌟 Características Principales

### 📱 1. Web Pública (Experiencia Cliente)
- **Carta Gastronómica Dinámica**: Visualización por pestañas de categorías (Entradas, Platos Fuertes, Postres, Bebidas) sincronizadas desde la API.
- **Buscador en Tiempo Real**: Filtrado al instante por nombre de plato o ingredientes.
- **Filtros Dietéticos Especializados**: Insignias activables para platillos **Veganos**, **Vegetarianos** y **Sin Gluten**.
- **Indicador de Disponibilidad**: Visualización en tiempo real de productos disponibles o agotados temporalmente.
- **Sistema de Reservas Online**: Formulario interactivo con fecha, hora, comensales y notas para solicitar mesa.

### 🛡️ 2. Panel de Administración (Backoffice)
- **Autenticación JWT Segura**: Acceso restringido por tokens JSON almacenados en cookies seguras `httpOnly`.
- **Gestión de Menú (CRUD Completo)**: Crear, editar, eliminar y conmutador rápido de stock (*En Stock* / *Agotado*).
- **Gestión de Categorías**: Organización y reordenamiento de las secciones del menú.
- **Gestión de Reservas**: Tabla de solicitudes recibidas con filtrado por estado (*Pendiente*, *Confirmada*, *Cancelada*) y cambio de estado a un solo clic.

### 🎨 3. Motor de Marca Blanca (White-Label Dynamic Theme Engine)
- **Personalización Visual en Vivo**: Selector interactivo de colores primario y secundario con vista previa en tiempo real.
- **Inyección CSS `:root`**: Actualización automática de las variables de Tailwind/CSS en la web pública sin necesidad de recompilar la aplicación.
- **Gestión del Perfil del Negocio**: Edición del Nombre del Restaurante, URL del Logotipo, Dirección, Teléfono, Correo y Eslogan.

---

## 🛠️ Tech Stack & Arquitectura

```
                       ┌─────────────────────────────────────────┐
                       │           Cliente Web (React)           │
                       │  Vite + TypeScript + Tailwind + Lucide  │
                       └───────────────────┬─────────────────────┘
                                           │  Axios HTTP / Cookies httpOnly
                                           ▼
                       ┌─────────────────────────────────────────┐
                       │             API REST Express            │
                       │        Node.js + TypeScript + JWT       │
                       └───────────────────┬─────────────────────┘
                                           │  Prisma Client
                                           ▼
                       ┌─────────────────────────────────────────┐
                       │          Base de Datos Persistente       │
                       │             SQLite / PostgreSQL         │
                       └─────────────────────────────────────────┘
```

| Capa | Tecnología |
| :--- | :--- |
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, Lucide React, Axios |
| **Backend** | Node.js, Express, TypeScript, JWT (`jsonwebtoken`), `bcryptjs`, `cookie-parser` |
| **Base de Datos** | Prisma ORM, SQLite (`dev.db`) o PostgreSQL |

---

## 📁 Estructura del Proyecto

```text
Gestion-restaurant/
├── .gitignore              # Exclusiones de Git (base de datos, envs, node_modules)
├── README.md               # Documentación general del proyecto
├── client/                 # Aplicación Frontend React + Vite
│   ├── src/
│   │   ├── components/     # Componentes reutilizables (Header, ProductCard, ReservationModal)
│   │   ├── context/        # ConfigContext (White-label engine) & AuthContext (JWT Session)
│   │   ├── pages/          # Web Pública y Vistas de Administración (Menu, Categories, Reservations, Settings)
│   │   ├── services/       # Cliente API Axios (`api.ts`)
│   │   └── types/          # Interfaces TypeScript
│   ├── tailwind.config.js  # Configuración de Tailwind con variables CSS dinámicas
│   └── vite.config.ts
└── server/                 # API REST Backend Node + Express
    ├── prisma/
    │   ├── schema.prisma   # Esquema Prisma (User, RestaurantConfig, Category, Product, Reservation)
    │   ├── seed.ts         # Datos de demostración y Admin inicial
    │   └── dev.db          # Base de datos SQLite local
    └── src/
        ├── controllers/    # Lógica de controladores (Auth, Config, Product, Category, Reservation)
        ├── middleware/     # Middleware de autenticación JWT
        ├── routes/         # Rutas de la API REST
        └── utils/          # Instancia de Prisma y JWT Helpers
```

---

## 🚀 Guía de Instalación y Ejecución Rápida

### 1. Clonar el repositorio e instalar dependencias

```bash
# Clonar repositorio
git clone <URL_DEL_REPOSITORIO>
cd Gestion-restaurant

# Instalar dependencias del backend
cd server
npm install

# Instalar dependencias del frontend
cd ../client
npm install
```

### 2. Configurar la Base de Datos e Inicializar Datos

En la carpeta `server/`:

```bash
cd server

# Crear la base de datos e igualar el esquema de Prisma
npx prisma db push

# Poblar la base de datos con información demo y usuario Administrador
npm run seed
```

#### 🔑 Credenciales Administrador Creadas por Defecto:
- **Email:** `admin@restaurant.com`
- **Contraseña:** `admin123`

### 3. Iniciar Servidores de Desarrollo

**Terminal 1 — Backend API (Puerto 5000):**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend App (Puerto 5173):**
```bash
cd client
npm run dev
```

Accede a la aplicación en tu navegador en: **`http://localhost:5173`**

---

## 📡 Referencia de Endpoints API REST

| Método | Endpoint | Descripción | Acceso |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Autentica al administrador y crea cookie `httpOnly` | Público |
| `POST` | `/api/auth/logout` | Destruye la sesión de cookie | Privado (Admin) |
| `GET` | `/api/auth/me` | Obtiene el perfil del usuario autenticado | Privado (Admin) |
| `GET` | `/api/config` | Obtiene los colores y datos del restaurante | Público |
| `PUT` | `/api/config` | Actualiza la marca blanca (colores, logo, datos) | Privado (Admin) |
| `GET` | `/api/categories` | Obtiene el listado de categorías del menú | Público |
| `POST` | `/api/categories` | Crea una nueva categoría | Privado (Admin) |
| `GET` | `/api/products` | Obtiene el catálogo de platillos | Público |
| `POST` | `/api/products` | Crea un nuevo plato en el menú | Privado (Admin) |
| `PUT` | `/api/products/:id` | Actualiza un plato o cambia su disponibilidad | Privado (Admin) |
| `DELETE` | `/api/products/:id` | Elimina un plato del menú | Privado (Admin) |
| `POST` | `/api/reservations` | Registra una nueva solicitud de reserva | Público |
| `GET` | `/api/reservations` | Lista las reservas recibidas | Privado (Admin) |
| `PATCH` | `/api/reservations/:id/status` | Cambia el estado de una reserva | Privado (Admin) |

---

## 📝 Licencia

Este proyecto está bajo la licencia **MIT**. Siéntete libre de modificarlo y adaptar el motor White-Label para tus propios clientes.
