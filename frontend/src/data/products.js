export const products = [
  {
    id: 'noir-essence',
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
    id: 'rose-velvet',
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
    id: 'celestial-spice',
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
    id: 'amber-nocturne',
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
    id: 'silver-dawn',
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
    id: 'velvet-unison',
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
]

export const getProductById = (id) => products.find(p => p.id === id)

export const getProductsByCategory = (category) => {
  if (category === 'All') return products
  return products.filter(p => p.category === category)
}