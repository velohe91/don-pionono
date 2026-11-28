# Don Pionono

Sitio de Don Pionono, pastelería, panadería y postres artesanales. Está hecho con Next.js (App Router), TypeScript y CSS propio, sin Tailwind ni librerías de interfaz. Se despliega en Vercel sin configuración extra.

## Requisitos

- Node.js 20 o superior
- npm

## Instalación

```bash
cd don-pionono
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Otros comandos:

```bash
npm run build
npm run start
npm run lint
```

## Antes de publicar

1. **WhatsApp.** El teléfono que se muestra es `7755 2233`. El enlace usa el número internacional de `lib/site.ts` (`whatsappE164`). Hoy está como El Salvador (`503`). Si el local está en otro país, cambia ese valor y vuelve a desplegar.
2. **Precios.** Los del catálogo son de ejemplo. Cámbialos en `lib/products.ts`.

## Imágenes

El sitio usa los PNG de `public/images/`:

| Archivo | Qué es |
| --- | --- |
| `public/images/logo.png` | Logo principal de color |
| `public/images/caja-pasteles.png` | Caja turquesa de empaque especial |
| `public/images/galletas.png` | Sticker circular sobre la galleta |
| `public/images/cupcakes.png` | Cupcake con tag |
| `public/images/brownies.png` | Bolsa blanca con brownie |

Para agregar otra foto, guárdala en esa carpeta y actualiza `image` en `lib/products.ts`:

```ts
image: "/images/galletas.png",
```

## Tipografía

- Textos y UI: [Raleway](https://fonts.google.com/specimen/Raleway), vía `next/font`.
- Logo: la fuente prevista es Motteka (Arterfak Project). Es comercial y no está en Google Fonts. El sitio usa **Chewy**, una display libre, bouncy y con carácter parecido.

Para usar Motteka cuando tengas licencia de webfont:

1. Guarda el archivo en `public/fonts/Motteka.woff2`.
2. En `app/layout.tsx`, cambia el import de Chewy por `next/font/local` y apunta `src` a ese archivo.
3. Mantén `variable: "--font-display"` para no tocar el CSS.

## Páginas

- `/` Inicio. Mensaje corto y, arriba de todo, la grilla de productos. Al tocar una tarjeta se abre el detalle con el botón de WhatsApp. Más abajo están los más pedidos.
- `/menu` El mismo catálogo, listo para crecer.
- `/acerca` Historia, filosofía y proceso.
- `/contacto` Formulario (nombre, teléfono, mensaje), WhatsApp e Instagram.

## Agregar un producto

En `lib/products.ts`, copia un objeto y cambia `id`, `slug`, textos, precio, categoría e imagen. Si `featured` es `true`, también sale en "Los más pedidos" del inicio.

## Pedidos

Hoy no hay carrito: cada pedido abre WhatsApp con un mensaje listo.

La estructura para un carrito futuro está en `lib/order.ts`:

- `CartLine` — producto, cantidad y nota
- `OrderDraft` — líneas más datos de quien pide
- `draftToMessage()` — arma el texto
- `whatsappHref()` — devuelve el enlace `wa.me`

El catálogo y las tarjetas no cambian cuando conectes ese borrador a un carrito.

## Despliegue en Vercel

1. Sube este proyecto a GitHub, GitLab o Bitbucket.
2. En [vercel.com/new](https://vercel.com/new), importa el repositorio.
3. Vercel detecta Next.js. No hace falta cambiar el comando de build ni agregar variables de entorno.
4. Pulsa Deploy.

Cada push a la rama principal vuelve a publicar el sitio. También puedes desplegar desde la carpeta con la CLI:

```bash
npx vercel
```

## Estructura

```
app/                páginas, layout, estilos globales, icono
components/         Navbar, Footer, tarjetas, modal, formulario
lib/                catálogo, marca, precios y mensajes de WhatsApp
types/              tipo Product
public/images/      logo y fotos de productos
```
