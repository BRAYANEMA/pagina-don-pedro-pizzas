# 🍕 Don Pedro Pizzas

**Aplicación web para la gestión de pedidos de una pizzería.**

Don Pedro Pizzas es un proyecto de desarrollo web que permite consultar un catálogo de pizzas, administrar un carrito de compras, registrar usuarios y gestionar pedidos mediante una interfaz web conectada a Supabase.

El proyecto fue desarrollado como práctica de programación para aplicar conocimientos de desarrollo frontend, JavaScript, bases de datos y autenticación.

## 🌐 Demo en línea

[Ver Don Pedro Pizzas](https://reliable-douhua-b06263.netlify.app/#menu)

## ✨ Funcionalidades

### Clientes
- Visualización del catálogo de pizzas.
- Selección de productos y tamaños.
- Carrito de compras.
- Modificación de cantidades y eliminación de productos.
- Registro e inicio de sesión.
- Consulta y actualización de información del perfil.
- Creación y consulta del historial de pedidos.
- Envío del resumen del pedido mediante WhatsApp.

### Administración
- Acceso al panel administrativo.
- Consulta de pedidos recibidos.
- Actualización del estado de los pedidos.

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura de la página. |
| CSS3 | Diseño y estilos visuales. |
| JavaScript | Lógica e interactividad. |
| Supabase | Servicios de backend y base de datos. |
| PostgreSQL | Gestión de datos mediante Supabase. |
| Supabase Auth | Autenticación de usuarios. |
| Netlify | Publicación de la aplicación. |
| Git y GitHub | Control de versiones y almacenamiento del código. |

## 📁 Estructura del proyecto

```text
Don Pedro Pizzas/
│
├── index.html
│
├── css/
│   └── styles.css
│
├── js/
│   └── app.js
│
├── database/
│   └── supabase-setup.sql
│
├── docs/
│   └── SUPABASE-SETUP.md
│
└── README.md
```

## 🚀 Instalación y ejecución local

1. Clona el repositorio:

```bash
git clone https://github.com/BRAYANEMA/pagina-don-pedro-pizzas.git
```

2. Abre la carpeta del proyecto en Visual Studio Code.

3. Configura Supabase siguiendo las instrucciones de:

`docs/SUPABASE-SETUP.md`

4. Ejecuta la aplicación utilizando la extensión **Live Server** de Visual Studio Code.

## 🗄️ Base de datos

El proyecto utiliza Supabase para gestionar la información de usuarios, perfiles y pedidos.

El archivo SQL de configuración se encuentra en:

`database/supabase-setup.sql`

La configuración de la base de datos incluye políticas de seguridad mediante Row Level Security (RLS).

**Importante:** nunca publiques claves privadas ni la clave `service_role` de Supabase en el código frontend.

## 🧪 Pruebas realizadas

Se realizaron pruebas funcionales manuales de:

- Carrito de compras.
- Registro e inicio de sesión.
- Cierre de sesión.
- Creación de pedidos.
- Historial de pedidos.
- Acceso al panel administrativo.
- Actualización del estado de los pedidos.
- Integración con WhatsApp.

Las funcionalidades anteriores fueron probadas durante el desarrollo. Estas pruebas no representan una auditoría completa de seguridad ni garantizan ausencia de errores en todos los escenarios.

## 🎯 Objetivo del proyecto

Aplicar conocimientos de programación web mediante la construcción de una aplicación funcional que integre frontend, autenticación, base de datos y gestión de pedidos.

## 👨‍💻 Autor

**Brayan Marín**

Proyecto personal de práctica y aprendizaje en desarrollo de software.

- GitHub: [BRAYANEMA](https://github.com/BRAYANEMA)
- Repositorio: [pagina-don-pedro-pizzas](https://github.com/BRAYANEMA/pagina-don-pedro-pizzas)
- Demo: [Don Pedro Pizzas](https://reliable-douhua-b06263.netlify.app/#menu)

---

*Desarrollado como proyecto de aprendizaje en desarrollo web.*
