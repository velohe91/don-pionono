import type { Product } from "@/types/product";

/**
 * Catálogo de Don Pionono.
 *
 * Para agregar un producto, copia un objeto de `products` y cambia
 * id, slug, textos, precio, categoría e imagen.
 * La foto va en public/images/ y `image` apunta a esa ruta.
 * Si `featured` es true, también aparece en "Los más pedidos" del inicio.
 *
 * Fotos actuales:
 * - /images/caja-pasteles.png  caja turquesa de empaque especial
 * - /images/galletas.png       sticker circular sobre la galleta
 * - /images/cupcakes.png       cupcake con tag
 * - /images/brownies.png       bolsa blanca con brownie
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
    image: "/images/caja-pasteles.png",
    imageAlt: "Caja turquesa de pasteles de Don Pionono",
    category: "Pasteles",
    highlight: "Para compartir",
  },
  {
    id: "galletas",
    slug: "galletas-artesanales",
    name: "Galletas artesanales",
    description:
      "Horneadas en tandas pequeñas, con el sticker circular de Don Pionono. Crujientes en el borde y suaves en el centro.",
    price: 6.5,
    priceSuffix: "el empaque",
    image: "/images/galletas.png",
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
    image: "/images/cupcakes.png",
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
    image: "/images/brownies.png",
    imageAlt: "Brownie de chocolate en la bolsa blanca de Don Pionono",
    category: "Brownies",
    featured: true,
  },
];

export const featuredProducts = products.filter((product) => product.featured);
