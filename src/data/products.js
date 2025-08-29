const products = [
  {
    id: 1,
    name: "Essence Mascara Lash Princess",
    brand: "Essence",
    description:
      "The Essence Mascara Lash Princess is a popular mascara known for its volumizing effect.",
    price: 9.99,
    discount: "-10.48%",
    image: "https://images-cdn.ubuy.co.in/6528e98330cec64f963af989-lash-princess-false-lash-effect-mascara.jpg",
  },
  {
    id: 2,
    name: "Eyeshadow Palette with Mirror",
    brand: "Glamour Beauty",
    description:
      "The Eyeshadow Palette with Mirror offers a versatile range of eyeshadow shades.",
    price: 19.99,
    discount: "-18.19%",
    image: "https://5.imimg.com/data5/SELLER/Default/2021/4/WJ/DZ/ZZ/110983237/nude-eayshadow-500x500.jpg",
  },
  {
    id: 3,
    name: "Powder Canister",
    brand: "Velvet Touch",
    description:
      "The Powder Canister is a finely milled setting powder designed to set makeup.",
    price: 14.99,
    discount: "-9.84%",
    image: "https://m.media-amazon.com/images/I/71x5sneK2wS._UF350,350_QL80_.jpg",
  },
  {
    id: 4,
    name: "Red Lipstick",
    brand: "Chic Cosmetics",
    description:
      "The Red Lipstick is a classic and bold choice for adding a pop of color.",
    price: 12.99,
    discount: "-12.16%",
    rating: 4.36,
    stock: 91,
    sku: "BEA-CHI-LIP-004",
    weight: "1g",
    image: "https://www.reneecosmetics.in/cdn/shop/files/8904473102075_1_4a32a191-36ee-4c65-8030-34056a64b040.jpg?v=1744744876&width=533",
  },
  {
    id: 5,
    name: "Red Nail Polish",
    brand: "Nail Couture",
    description:
      "The Red Nail Polish offers a rich and glossy hue for vibrant nails.",
    price: 8.99,
    discount: "-11.44%",
    image: "https://cdn.shopify.com/s/files/1/0649/4879/7673/products/big-apple-red-nln25-nail-lacquer-22001014069_5d248308-fefd-4aef-a1c2-abaedcd41a56.jpg?v=1668556954",
  },
  {
    id: 6,
    name: "Calvin Klein CK One",
    brand: "Calvin Klein",
    description:
      "CK One by Calvin Klein is a classic unisex fragrance, known for its fresh and clean scent.",
    price: 49.99,
    discount: "-1.89%",
    image: "https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/products/pictures/item/free/original/000000000494434334/0ft4IF9XjC-000000000494434334_3.jpeg",
  },
  
  {
    id: 7,
    name: "Foundation Liquid Matte",
    brand: "Luxe Glow",
    description:
      "A full-coverage foundation that provides a matte finish lasting up to 12 hours.",
    price: 24.99,
    discount: "-15.00%",
    rating: 4.5,
    stock: 120,
    sku: "LUX-FOU-MAT-007",
    weight: "30ml",
    image: "https://milabeaute.com/cdn/shop/files/LF006_-Copy_2.jpg?v=1751952610",
  },
  {
    id: 8,
    name: "Makeup Brush Set",
    brand: "ProStyle",
    description:
      "A 10-piece professional makeup brush set with soft bristles for flawless blending.",
    price: 29.99,
    discount: "-20.00%",
    image: "https://praush.com/cdn/shop/files/1_95691912-b1df-47b4-8b3d-8dd95234162c.jpg?v=1731141637",
  },
  {
    id: 9,
    name: "Highlighter Palette",
    brand: "Shimmer Luxe",
    description:
      "A palette with 4 luminous highlighter shades for a radiant glow.",
    price: 17.99,
    discount: "-8.25%",
    image: "https://shopaarel.com/cdn/shop/files/StudioGlow_HighlighterProduct_USP_3.jpg?v=1736343827",
  },
  {
    id: 10,
    name: "Liquid Eyeliner Pen",
    brand: "EyeDefine",
    description:
      "Waterproof liquid eyeliner pen with precision tip for sharp lines.",
    price: 11.99,
    discount: "-6.00%",
    stock: 85,
    sku: "EYE-LIN-PEN-010",
    weight: "2ml",
    image: "https://www.facescanada.com/cdn/shop/files/1_04fb3bd6-f43e-4e5f-acbc-4e3363b2d341.jpg?v=1710700009",
  },
  {
    id: 11,
    name: "BB Cream SPF 30",
    brand: "GlowCare",
    description:
      "A lightweight BB cream with SPF 30 for sun protection and natural coverage.",
    price: 21.99,
    discount: "-10.00%",
    image: "https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/products/pictures/item/free/original/clinique/19K79BSN7ZU-1/1/FcfPIwQWGa-2.jpg",
  },
  {
    id: 12,
    name: "Hair Serum Shine Boost",
    brand: "SilkyCare",
    description:
      "A nourishing hair serum that adds shine and reduces frizz instantly.",
    price: 15.49,
    discount: "-5.00%",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNX_DgbgwG8SG-DgsCLlEi5aFfTdbYyS5lxQ&s",
  },
  {
    id: 13,
    name: "Facial Cleanser Foam",
    brand: "FreshSkin",
    description:
      "Gentle foaming cleanser that removes impurities while keeping skin hydrated.",
    price: 13.49,
    discount: "-7.00%",
    rating: 4.7,
    stock: 150,
    sku: "FRE-CLE-FOA-013",
    weight: "100ml",
    image: "https://www.drsheths.com/cdn/shop/files/29.jpg?v=1689414858",
  },
  {
    id: 14,
    name: "Moisturizing Day Cream",
    brand: "HydraGlow",
    description:
      "Daily moisturizing cream enriched with vitamins for soft, radiant skin.",
    price: 18.99,
    discount: "-9.50%",
    image: "https://images-static.nykaa.com/media/catalog/product/0/3/0329e388806182535475_2.jpg?tr=w-500",
  },
  {
    id: 15,
    name: "Perfume Floral Bliss",
    brand: "Aroma Luxe",
    description:
      "A floral fragrance with notes of jasmine, rose, and vanilla for an elegant touch.",
    price: 59.99,
    discount: "-12.00%",
    image: "https://images.meesho.com/images/products/403312628/ushwz_512.webp?width=512",
  },
];

export default products;
