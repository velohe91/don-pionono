import type { Product } from "@/types/product";

/**
 * Catálogo de Don Pionono.
 *
 * Para agregar un producto, copia un objeto de `products` y cambia
 * id, slug, textos, precio, categoría e imagen.
 * Si `featured` es true, también aparece en "Los más pedidos" del inicio.
 *
 * Fotos que hay que colocar (hoy cada ruta apunta a un dibujo de reserva
 * en public/images/, para que el sitio se vea completo):
 *
 * 1. Caja de pasteles
 *    Foto real: la caja turquesa del empaque especial.
 *    Guárdala como public/images/caja-pasteles.jpg
 *    y cambia `image` a "/images/caja-pasteles.jpg".
 *
 * 2. Galletas artesanales
 *    Foto real: el sticker circular sobre la galleta.
 *    Guárdala como public/images/galletas.jpg
 *    y cambia `image` a "/images/galletas.jpg".
 *
 * 3. Cupcakes
 *    Foto real: el cupcake con tag.
 *    Guárdala como public/images/cupcakes.jpg
 *    y cambia `image` a "/images/cupcakes.jpg".
 *
 * 4. Brownies
 *    Foto real: la bolsa blanca con el brownie.
 *    Guárdala como public/images/brownies.jpg
 *    y cambia `image` a "/images/brownies.jpg".
 *
 * Logo principal de color: public/images/logo.svg
 * Si el archivo oficial es PNG, guárdalo como public/images/logo.png
 * y actualiza la ruta en components/Logo.tsx.
 *
 * Los precios son de ejemplo.
 */
export const products: Product[] = [
  {
    id: "caja-pasteles",
    slug: "caja-de-pasteles",
    name: "Caja de pasteles",
    description:
      "Una selección de pasteles en la caja turquesa de la casa. Sirve para regalar, celebrar o llegar con algo que se nota hecho a mano.",
    price: 22,
    image: "/images/caja-pasteles.svg",
    imageAlt: "Caja turquesa de pasteles de Don Pionono",
    category: "Pasteles",
    highlight: "Para regalar",
  },
  {
    id: "galletas",
    slug: "galletas-artesanales",
    name: "Galletas artesanales",
    description:
      "Horneadas en tandas pequeñas, con el sticker circular de Don Pionono. Crujientes en el borde y suaves en el centro.",
    price: 6.5,
    priceSuffix: "el empaque",
    image: "/images/galletas.svg",
    imageAlt: "Galleta artesanal con el sticker circular de Don Pionono",
    category: "Galletas",
    featured: true,
  },
  {
    id: "cupcakes",
    slug: "cupcakes",
    name: "Cupcakes",
    description:
      "Decorados a mano y con su tag. Quedan bien en un cumpleaños chico o cuando el antojo pide algo lindo, no solo dulce.",
    price: 3.5,
    priceSuffix: "c/u",
    image: "/images/cupcakes.svg",
    imageAlt: "Cupcake decorado con el tag de Don Pionono",
    category: "Cupcakes",
    featured: true,
  },
  {
    id: "brownies",
    slug: "brownies",
    name: "Brownies",
    description:
      "Chocolate intenso, empacado en la bolsa blanca. Húmedo por dentro, con la orilla apenas crocante. Se come lento.",
    price: 4.25,
    priceSuffix: "la bolsa",
    image: "/images/brownies.svg",
    imageAlt: "Brownie de chocolate en la bolsa blanca de Don Pionono",
    category: "Brownies",
    featured: true,
  },
];

export const featuredProducts = products.filter((product) => product.featured);
