import mongoose from 'mongoose';
import dotenv from 'dotenv';
import colors from 'colors';
import Product from './models/Product.js';
import connectDB from './config/db.js';

dotenv.config();

connectDB();

const products = [
  {
    name: 'Noir Essence',
    category: 'Men',
    price: 15000,
    rating: 4.8,
    description: 'A refined evening fragrance with oud, leather, and amber notes that leave a lasting impression.',
    image: '/@fs/c:/Users/AS/Downloads/syed ghani perfume image.webp',
    details: 'Velvety oud and warm cedar create an elegant trail for nights that demand attention.',
    ingredients: 'Oud, leather, amber, black pepper, tonka bean',
    popularity: 92
  },
  {
    name: 'Rose Velvet',
    category: 'Women',
    price: 12000,
    rating: 4.6,
    description: 'A delicate blend of rose, jasmine, and powdery musk crafted for romantic days.',
    image: '/@fs/c:/Users/AS/Downloads/elie saab perfume.jpg',
    details: 'Soft petals and sparkling citrus accentuate the graceful character of this signature scent.',
    ingredients: 'Turkish rose, jasmine, musk, vanilla, bergamot',
    popularity: 88
  },
  {
    name: 'Celestial Spice',
    category: 'Unisex',
    price: 18000,
    rating: 4.9,
    description: 'A luminous unisex blend of saffron, vetiver, and tonka bean for a bold and polished presence.',
    image: '/@fs/c:/Users/AS/Downloads/Signature perfume.webp',
    details: 'A hypnotic aroma for those who seek intrigue and sophistication in every moment.',
    ingredients: 'Saffron, vetiver, tonka bean, vanilla, leather',
    popularity: 97
  },
  {
    name: 'Amber Nocturne',
    category: 'Women',
    price: 14000,
    rating: 4.7,
    description: 'A sensual amber bouquet layered with floral touches, perfect for after-dark allure.',
    image: '/@fs/c:/Users/AS/Downloads/pexels perfume.jpg',
    details: 'Luxurious amber warmed by vanilla and roses, capturing midnight glamour.',
    ingredients: 'Amber, vanilla, rose, sandalwood, patchouli',
    popularity: 85
  },
  {
    name: 'Silver Dawn',
    category: 'Men',
    price: 11000,
    rating: 4.5,
    description: 'A crisp woody scent with citrus and aromatic herbs crafted for modern confidence.',
    image: '/@fs/c:/Users/AS/Downloads/most-expensive-perfumes.webp',
    details: 'Bright bergamot meets smoky cedar for a polished daytime statement.',
    ingredients: 'Bergamot, cedarwood, basil, black pepper, musk',
    popularity: 80
  },
  {
    name: 'Velvet Unison',
    category: 'Unisex',
    price: 16000,
    rating: 4.9,
    description: 'A luxurious harmony of sandalwood, tuberose, and creamy tonka for bold elegance.',
    image: '/@fs/c:/Users/AS/Downloads/elegant perfume.webp',
    details: 'Poised and unforgettable, a modern classic in every bottle.',
    ingredients: 'Sandalwood, tuberose, tonka bean, vanilla, spice',
    popularity: 94
  }
];

const importData = async () => {
  try {
    await Product.deleteMany();

    await Product.insertMany(products);

    console.log('Data Imported!'.green.inverse);
    process.exit();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Product.deleteMany();

    console.log('Data Destroyed!'.red.inverse);
    process.exit();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
