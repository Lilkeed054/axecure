const IMG = (id) => `https://images.unsplash.com/${id}?w=900&q=80&auto=format&fit=crop`;

export const products = [
  {
    id: 'aj1-retro-high',
    name: 'Air Jordan 1 Retro High OG',
    brand: 'Air Jordan',
    category: 'air-jordan',
    gender: 'men',
    price: 220,
    sizes: [7, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    images: [IMG('photo-1552346154-21d32810aba3'), IMG('photo-1606107557195-0e29a4b5b4aa')],
    description:
      'The silhouette that started a dynasty. Premium leather, OG colorblocking and a story that never ends.',
    isNew: false,
    isBestSeller: true
  },
  {
    id: 'aj3-retro',
    name: 'Air Jordan 3 Retro',
    brand: 'Air Jordan',
    category: 'air-jordan',
    gender: 'men',
    price: 210,
    sizes: [8, 8.5, 9, 9.5, 10, 11],
    images: [IMG('photo-1600269452121-4f2416e55c28'), IMG('photo-1556906781-9a412961c28c')],
    description: 'Elephant print, visible Air, and Tinker Hatfield DNA. A certified classic.',
    isNew: false,
    isBestSeller: false
  },
  {
    id: 'aj4-retro',
    name: 'Air Jordan 4 Retro',
    brand: 'Air Jordan',
    category: 'air-jordan',
    gender: 'men',
    price: 240,
    sizes: [8, 9, 9.5, 10, 10.5, 11, 12],
    images: [IMG('photo-1605348532760-6753d2c43329'), IMG('photo-1539185441755-769473a23570')],
    description: 'Mesh, wings and legacy. Every detail engineered for the culture.',
    isNew: true,
    isBestSeller: true
  },
  {
    id: 'af1-07',
    name: "Nike Air Force 1 '07",
    brand: 'Nike',
    category: 'nike-air-force',
    gender: 'unisex',
    price: 130,
    sizes: [7, 8, 9, 10, 11, 12],
    images: [IMG('photo-1595950653106-6c9ebd614d3a'), IMG('photo-1549298916-b41d501d3772')],
    description: 'The eternal white sneaker. Forty years of street credibility, zero compromise.',
    isNew: false,
    isBestSeller: true
  },
  {
    id: 'af1-premium',
    name: 'Air Force 1 Premium',
    brand: 'Nike',
    category: 'nike-air-force',
    gender: 'women',
    price: 150,
    sizes: [6, 7, 8, 9, 10],
    images: [IMG('photo-1542291026-7eec264c27ff'), IMG('photo-1608231387042-66d1773070a5')],
    description: 'Elevated materials and a silhouette that never misses.',
    isNew: true,
    isBestSeller: false
  },
  {
    id: 'dunk-low',
    name: 'Nike Dunk Low Retro',
    brand: 'Nike',
    category: 'nike-dunk',
    gender: 'unisex',
    price: 110,
    sizes: [7, 8, 9, 10, 11],
    images: [IMG('photo-1525966222134-fcfa99b8ae77'), IMG('photo-1556906781-9a412961c28c')],
    description: 'Basketball heritage remixed for the streets. A modern staple.',
    isNew: false,
    isBestSeller: true
  },
  {
    id: 'dunk-high',
    name: 'Nike Dunk High',
    brand: 'Nike',
    category: 'nike-dunk',
    gender: 'women',
    price: 125,
    sizes: [6, 7, 8, 9],
    images: [IMG('photo-1584735175315-9d5df23860e6'), IMG('photo-1595341888016-a392ef81b7de')],
    description: 'Elevated profile, bold colorways, unmistakable presence.',
    isNew: true,
    isBestSeller: false
  },
  {
    id: 'campus-00s',
    name: 'Adidas Campus 00s',
    brand: 'Adidas',
    category: 'adidas-originals',
    gender: 'men',
    price: 120,
    sizes: [8, 9, 10, 11, 12],
    images: [IMG('photo-1512374382149-233c42b6a83b'), IMG('photo-1584735175315-9d5df23860e6')],
    description: 'Fat tongue, oversized attitude. The 00s Campus rebuilt for today.',
    isNew: false,
    isBestSeller: false
  },
  {
    id: 'samba-og',
    name: 'Adidas Samba OG',
    brand: 'Adidas',
    category: 'adidas-originals',
    gender: 'women',
    price: 100,
    sizes: [6, 7, 8, 9, 10],
    images: [IMG('photo-1512374382149-233c42b6a83b'), IMG('photo-1549298916-b41d501d3772')],
    description: 'Terrace royalty. The Samba has never left the conversation.',
    isNew: false,
    isBestSeller: true
  },
  {
    id: 'air-max-90',
    name: 'Nike Air Max 90',
    brand: 'Nike',
    category: 'lifestyle',
    gender: 'men',
    price: 140,
    sizes: [8, 9, 10, 11],
    images: [IMG('photo-1491553895911-0055eca6402d'), IMG('photo-1552346154-21d32810aba3')],
    description: 'Visible Air, bold panels, unmistakable energy. An icon of the running era.',
    isNew: false,
    isBestSeller: false
  },
  {
    id: 'nb-550',
    name: 'New Balance 550',
    brand: 'New Balance',
    category: 'lifestyle',
    gender: 'women',
    price: 120,
    sizes: [6, 7, 8, 9],
    images: [IMG('photo-1595341888016-a392ef81b7de'), IMG('photo-1542291026-7eec264c27ff')],
    description: 'A vintage hoops silhouette reimagined as modern streetwear staple.',
    isNew: true,
    isBestSeller: false
  },
  {
    id: 'nb-990v6',
    name: 'New Balance 990v6',
    brand: 'New Balance',
    category: 'lifestyle',
    gender: 'men',
    price: 200,
    sizes: [8, 9, 10, 11, 12],
    images: [IMG('photo-1571244298049-1a43b7b8b520'), IMG('photo-1556906781-9a412961c28c')],
    description: 'American craftsmanship meets performance engineering. A true daily driver.',
    isNew: false,
    isBestSeller: false
  }
];

export const brands = ['Air Jordan', 'Nike', 'Adidas', 'New Balance'];
export const allSizes = Array.from(new Set(products.flatMap(p => p.sizes))).sort((a, b) => a - b);