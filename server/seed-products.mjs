import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const products = [
  {
    name: "Rose Gold Essence",
    category: "perfume",
    price: "89.99",
    description: "A luxurious rose-based perfume with warm amber notes. Perfect for romantic evenings.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/product-rose-gold-essence-88ajPqFSUR4ZtJkrXcSRGV.webp",
    rating: "4.8",
    skinTypes: ["oily", "combination", "sensitive"],
    scentProfile: "Floral"
  },
  {
    name: "Velvet Lotion",
    category: "lotion",
    price: "45.99",
    description: "Silky smooth body lotion that deeply nourishes dry skin. Infused with rose gold shimmer.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/product-velvet-lotion-CfcJLd2PzNyr3StHrSVDwM.webp",
    rating: "4.7",
    skinTypes: ["dry", "sensitive"],
    scentProfile: "Floral"
  },
  {
    name: "Citrus Dreams",
    category: "perfume",
    price: "79.99",
    description: "Bright and energizing citrus fragrance with hints of bergamot and lemon. Perfect for daytime.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/product-citrus-dreams-94EZXt6WXQRGctTTFWXqsa.webp",
    rating: "4.6",
    skinTypes: ["oily", "combination"],
    scentProfile: "Citrus"
  },
  {
    name: "Silk Touch Lotion",
    category: "lotion",
    price: "52.99",
    description: "Lightweight lotion with a silky finish. Absorbs quickly without greasy residue.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/product-silk-touch-lotion-B4snZbMQkSNNHpcvfJZwaH.webp",
    rating: "4.5",
    skinTypes: ["oily", "combination", "normal"],
    scentProfile: "Floral"
  },
  {
    name: "Midnight Elegance",
    category: "perfume",
    price: "99.99",
    description: "Sophisticated evening fragrance with dark musk and woody notes. A statement scent.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/product-midnight-elegance-ReTEbANXx9dCkD7toBwkM9.webp",
    rating: "4.9",
    skinTypes: ["all"],
    scentProfile: "Woody"
  },
  {
    name: "Lavender Dream Lotion",
    category: "lotion",
    price: "48.99",
    description: "Calming lavender-infused lotion perfect for relaxation. Soothing for sensitive skin.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/product-lavender-lotion-ULx7NtYRceqLpLJmdUvanU.webp",
    rating: "4.7",
    skinTypes: ["sensitive", "dry"],
    scentProfile: "Herbal"
  },
  {
    name: "Ocean Breeze",
    category: "perfume",
    price: "74.99",
    description: "Fresh aquatic fragrance with sea salt and marine notes. Refreshing and clean.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/product-ocean-breeze-5fkEMmARM5w.webp",
    rating: "4.4",
    skinTypes: ["oily", "combination"],
    scentProfile: "Aquatic"
  },
  {
    name: "Honey Gold Lotion",
    category: "lotion",
    price: "55.99",
    description: "Nourishing lotion with golden honey extract. Moisturizes and protects.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/product-honey-gold-lotion-eiMqvWxwfAA9a8Gb9EKi5a.webp",
    rating: "4.6",
    skinTypes: ["dry", "normal"],
    scentProfile: "Sweet"
  }
];

async function seed() {
  try {
    const connection = await mysql.createConnection(process.env.DATABASE_URL);
    
    for (const product of products) {
      await connection.execute(
        `INSERT INTO products (name, category, price, description, image, rating, skinTypes, scent_profile) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          product.name,
          product.category,
          product.price,
          product.description,
          product.image,
          product.rating,
          JSON.stringify(product.skinTypes),
          product.scentProfile
        ]
      );
    }
    
    console.log('✓ Products seeded successfully!');
    await connection.end();
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
}

seed();
