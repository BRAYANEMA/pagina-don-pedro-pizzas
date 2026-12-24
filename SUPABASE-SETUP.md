# Configuración de cuentas y pedidos

El sitio usa Supabase Auth y Postgres. La página puede publicar la URL y la clave **anon/publishable**; nunca pongas una clave `service_role` en el HTML.

## 1. Crear la base de datos

1. Crea un proyecto en [Supabase](https://supabase.com/dashboard) y guarda la contraseña de base de datos en un gestor seguro.
2. En **SQL Editor**, ejecuta todo el archivo `supabase-setup.sql`.
3. En **Authentication → Providers**, habilita Email. Para cuentas verificadas, deja activo el correo de confirmación y configura el envío de correo.
4. En **Authentication → URL Configuration**, agrega el dominio de Netlify del sitio a **Site URL** y **Redirect URLs**.
5. En **Project Settings → API**, copia el **Project URL** y la clave **anon/public** (o la publishable key). No copies la `service_role`.
6. Si conectas otro proyecto, reemplaza `CONFIG.supabaseUrl` y `CONFIG.supabaseAnonKey` en `Don Pedro Pizzas.html` con esos valores públicos.

## 2. Activar la cuenta de administrador

1. Se invitó a `admin.ficticio@ejemplo.com` y el rol `admin` ya está asignado en Supabase.
2. Acepta la invitación desde ese correo. En el sitio, inicia sesión y establece una contraseña desde la sección **Contraseña** de tu cuenta.
3. La cabecera mostrará **Panel admin**. Desde ahí se pueden consultar todos los pedidos y actualizar su estado.

No escribas contraseñas en el sitio ni en este archivo. El rol no se puede asignar desde el formulario público: los futuros administradores requieren una invitación y el cambio de rol desde SQL Editor, con acceso de propietario al proyecto.

## Permisos

- Los clientes solo leen sus propios pedidos y actualizan sus datos de perfil.
- El administrador puede leer todos los pedidos y actualizar su estado.
- El pedido se crea mediante `place_order`, que valida los productos y calcula los precios en la base de datos; no confía en los totales enviados por el navegador.
- La dirección y el teléfono quedan guardados en el perfil y como copia en cada pedido para que el panel admin muestre los datos usados al comprar.

Antes de publicar precios diferentes, actualiza tanto `MENU` en el HTML como `products_catalog` en Supabase; el precio válido del pedido es el del catálogo de la base de datos.
