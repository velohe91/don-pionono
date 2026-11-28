export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  /** Precio de ejemplo, en dólares. */
  price: number;
  /** Aclara la unidad: "c/u", "la bolsa", "el empaque". */
  priceSuffix?: string;
  /** Ruta pública, por ejemplo /images/galletas.png */
  image: string;
  imageAlt: string;
  category: string;
  /** Sale también en "Los más pedidos" del inicio. */
  featured?: boolean;
  /** Etiqueta corta sobre la foto, por ejemplo "Para regalar". */
  highlight?: string;
};
