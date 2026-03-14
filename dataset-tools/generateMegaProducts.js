const fs = require("fs");
const { faker } = require("@faker-js/faker");

const categories = [
  "Women Ethnic",
  "Women Western",
  "Men Fashion",
  "Electronics",
  "Home & Kitchen",
  "Beauty & Personal Care",
  "Jewellery",
  "Kids Fashion",
  "Footwear",
  "Accessories"
];

const brands = [
  "AmazeStyle",
  "UrbanThreads",
  "DesiTrend",
  "StyleHub",
  "FashionWave",
  "SmartTech",
  "HomeElite",
  "GlowBeauty",
  "RoyalJewels",
  "KiddoWear"
];

/* REAL CATEGORY IMAGE POOLS */

const imagePool = {

  "Women Ethnic": [
    "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b",
    "https://images.unsplash.com/photo-1610030469983-98e550d6193c",
    "https://images.pexels.com/photos/9963299/pexels-photo-9963299.jpeg"
  ],

  "Women Western": [
    "https://images.unsplash.com/photo-1520975922284-91a53cdd7d5c",
    "https://images.pexels.com/photos/1082529/pexels-photo-1082529.jpeg",
    "https://images.unsplash.com/photo-1495385794356-15371f348c31"
  ],

  "Men Fashion": [
    "https://images.unsplash.com/photo-1617137968427-85924d800a71",
    "https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
  ],

  "Electronics": [
    "https://images.unsplash.com/photo-1498049794561-7780e7231661",
    "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg",
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  ],

  "Home & Kitchen": [
    "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6",
    "https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
  ],

  "Beauty & Personal Care": [
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348",
    "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg",
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
  ],

  "Jewellery": [
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338",
    "https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg",
    "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908"
  ],

  "Kids Fashion": [
    "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea",
    "https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba"
  ],

  "Footwear": [
    "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77",
    "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  ],

  "Accessories": [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg",
    "https://images.unsplash.com/photo-1518546305927-5a555bb7020d"
  ]

};

const products = [];

for (let i = 0; i < 1000; i++) {

  const price = faker.number.int({ min: 199, max: 2499 });
  const discount = faker.number.int({ min: 10, max: 60 });
  const finalPrice = Math.floor(price - (price * discount) / 100);

  const category = faker.helpers.arrayElement(categories);

  const categoryImages = imagePool[category];

  const images = [
    faker.helpers.arrayElement(categoryImages),
    faker.helpers.arrayElement(categoryImages)
  ];

  const title = faker.commerce.productName();

  products.push({

    title: title,
    description: faker.commerce.productDescription(),

    category: category,
    brand: faker.helpers.arrayElement(brands),

    price: price,
    discount: discount,
    finalPrice: finalPrice,

    rating: faker.number.float({ min: 3.5, max: 5, precision: 0.1 }),

    stock: faker.number.int({ min: 10, max: 300 }),

    images: images,

    seller: "AmazeKart Official",

    createdAt: new Date()

  });

}

fs.writeFileSync(
  "megaProducts.json",
  JSON.stringify(products, null, 2)
);

console.log("✅ 1000 product dataset created with real product images");