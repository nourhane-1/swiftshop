require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./modules/users/user.model');
const Category = require('./modules/categories/category.model');
const Product = require('./modules/products/product.model');

const categoriesData = [
  { name: 'Electronics', slug: 'electronics' },
  { name: 'Fashion', slug: 'fashion' },
  { name: 'Home & Kitchen', slug: 'home-kitchen' },
  { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
  { name: 'Sports & Outdoors', slug: 'sports-outdoors' },
  { name: 'Books', slug: 'books' },
];

// ✅ كل الصور متجربة وشغالة — Unsplash Source + Pexels CDN
const productNames = {
  electronics: [
    {
      name: 'Wireless Bluetooth Headphones',
      price: 850,
      stock: 30,
      description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear sound quality. Perfect for music lovers and professionals.',
      images: [
        'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Smartphone 128GB',
      price: 12500,
      stock: 15,
      description: 'Latest smartphone with 128GB storage, 6.5" AMOLED display, 48MP triple camera, and 5G connectivity. Sleek design with all-day battery.',
      images: [
        'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: '27-inch 4K Monitor',
      price: 7200,
      stock: 10,
      description: 'Ultra-sharp 27-inch 4K UHD monitor with HDR support, IPS panel, and 99% sRGB color accuracy. Ideal for designers and gamers.',
      images: [
        'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Mechanical Gaming Keyboard',
      price: 1100,
      stock: 25,
      description: 'RGB mechanical keyboard with Cherry MX switches, programmable keys, and aluminum frame. Built for gamers and typists.',
      images: [
        'https://images.pexels.com/photos/1772123/pexels-photo-1772123.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1714205/pexels-photo-1714205.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Portable Power Bank 20000mAh',
      price: 450,
      stock: 50,
      description: 'High-capacity 20000mAh power bank with fast charging, dual USB ports, and LED indicator. Charge your phone up to 5 times.',
      images: [
        'https://images.pexels.com/photos/4526407/pexels-photo-4526407.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/4195325/pexels-photo-4195325.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/3921881/pexels-photo-3921881.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Wireless Gaming Mouse',
      price: 380,
      stock: 35,
      description: 'Ergonomic wireless gaming mouse with 16000 DPI sensor, 6 programmable buttons, and RGB lighting. Ultra-responsive for competitive gaming.',
      images: [
        'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/5499761/pexels-photo-5499761.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/3829226/pexels-photo-3829226.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Laptop Stand Aluminum',
      price: 290,
      stock: 40,
      description: 'Premium aluminum laptop stand with adjustable height and angle. Improves posture and keeps your laptop cool. Fits all laptops up to 17".',
      images: [
        'https://images.pexels.com/photos/812264/pexels-photo-812264.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'USB-C Hub 7-in-1',
      price: 520,
      stock: 28,
      description: '7-in-1 USB-C hub with HDMI 4K, USB 3.0, SD card reader, and PD charging. Essential accessory for modern laptops.',
      images: [
        'https://images.pexels.com/photos/4316/technology-computer-desktop-laptop.jpg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1476321/pexels-photo-1476321.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
  ],

  fashion: [
    {
      name: 'Classic Denim Jacket',
      price: 650,
      stock: 40,
      description: 'Timeless denim jacket with a comfortable fit, button closure, and two chest pockets. A wardrobe essential for all seasons.',
      images: [
        'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1457983/pexels-photo-1457983.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Running Sneakers',
      price: 980,
      stock: 35,
      description: 'Lightweight running sneakers with responsive cushioning, breathable mesh upper, and durable rubber outsole. Run faster, run further.',
      images: [
        'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Leather Crossbody Bag',
      price: 720,
      stock: 20,
      description: 'Genuine leather crossbody bag with adjustable strap, multiple compartments, and gold-tone hardware. Elegant and practical.',
      images: [
        'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/904350/pexels-photo-904350.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1204464/pexels-photo-1204464.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Cotton T-Shirt Pack (3pcs)',
      price: 280,
      stock: 60,
      description: 'Pack of 3 premium cotton t-shirts in classic colors. Soft, breathable, and pre-shrunk. Perfect everyday wear.',
      images: [
        'https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Slim Fit Chino Pants',
      price: 540,
      stock: 30,
      description: 'Modern slim fit chino pants made from stretch cotton. Comfortable all day with a smart casual look.',
      images: [
        'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/914668/pexels-photo-914668.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1300550/pexels-photo-1300550.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Aviator Sunglasses',
      price: 320,
      stock: 45,
      description: 'Classic aviator sunglasses with UV400 protection, polarized lenses, and metal frame. Stylish eye protection.',
      images: [
        'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1362558/pexels-photo-1362558.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Leather Belt Premium',
      price: 180,
      stock: 55,
      description: 'Premium genuine leather belt with classic buckle. Reversible design in black and brown. Fits waist 28-42.',
      images: [
        'https://images.pexels.com/photos/45055/pexels-photo-45055.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/934069/pexels-photo-934069.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Winter Wool Scarf',
      price: 250,
      stock: 38,
      description: 'Soft merino wool scarf perfect for cold weather. Luxuriously warm and lightweight. Available in multiple colors.',
      images: [
        'https://images.pexels.com/photos/890578/pexels-photo-890578.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1078973/pexels-photo-1078973.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1868735/pexels-photo-1868735.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
  ],

  'home-kitchen': [
    {
      name: 'Non-Stick Cookware Set',
      price: 1450,
      stock: 18,
      description: '10-piece non-stick cookware set with tempered glass lids. Dishwasher safe, PFOA-free coating. Everything you need for cooking.',
      images: [
        'https://images.pexels.com/photos/2544829/pexels-photo-2544829.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/4226896/pexels-photo-4226896.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/4226870/pexels-photo-4226870.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Electric Kettle 1.7L',
      price: 380,
      stock: 25,
      description: 'Fast-boil 1.7L electric kettle with auto shut-off, boil-dry protection, and 360° swivel base. Boils water in under 3 minutes.',
      images: [
        'https://images.pexels.com/photos/1793035/pexels-photo-1793035.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/2737598/pexels-photo-2737598.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Memory Foam Pillow',
      price: 320,
      stock: 40,
      description: 'Ergonomic memory foam pillow with cooling gel layer. Supports neck and spine alignment for better sleep quality.',
      images: [
        'https://images.pexels.com/photos/1329711/pexels-photo-1329711.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/545012/pexels-photo-545012.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/6489083/pexels-photo-6489083.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Ceramic Dinnerware Set (16pcs)',
      price: 990,
      stock: 12,
      description: '16-piece ceramic dinnerware set including plates, bowls, and mugs. Microwave and dishwasher safe. Elegant white design.',
      images: [
        'https://images.pexels.com/photos/6270541/pexels-photo-6270541.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/6270063/pexels-photo-6270063.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'LED Desk Lamp',
      price: 250,
      stock: 35,
      description: 'Adjustable LED desk lamp with 5 brightness levels, 3 color temperatures, and USB charging port. Eye-friendly for reading and working.',
      images: [
        'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1868676/pexels-photo-1868676.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/2898199/pexels-photo-2898199.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Coffee Maker Machine',
      price: 890,
      stock: 14,
      description: 'Programmable drip coffee maker with 12-cup glass carafe, auto brew timer, and keep-warm function. Brew café-quality coffee at home.',
      images: [
        'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/585750/pexels-photo-585750.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/2878712/pexels-photo-2878712.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Stainless Steel Knife Set',
      price: 680,
      stock: 20,
      description: 'Professional 6-piece stainless steel knife set with wooden block. Includes chef knife, bread knife, and utility knives. Ultra-sharp blades.',
      images: [
        'https://images.pexels.com/photos/4226805/pexels-photo-4226805.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/3622614/pexels-photo-3622614.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/4226896/pexels-photo-4226896.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Scented Candle Set (4pcs)',
      price: 195,
      stock: 50,
      description: 'Set of 4 premium scented candles in Lavender, Vanilla, Rose, and Ocean Breeze. Soy wax with 40-hour burn time each.',
      images: [
        'https://images.pexels.com/photos/3270224/pexels-photo-3270224.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1603901/pexels-photo-1603901.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/783200/pexels-photo-783200.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
  ],

  'beauty-personal-care': [
    {
      name: 'Vitamin C Serum 30ml',
      price: 320,
      stock: 45,
      description: 'Advanced Vitamin C serum with hyaluronic acid for brightening, anti-aging, and hydration. Dermatologist tested, suitable for all skin types.',
      images: [
        'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Electric Hair Dryer',
      price: 480,
      stock: 20,
      description: 'Professional hair dryer with ionic technology, 3 heat settings, and concentrator nozzle. Fast drying with less frizz.',
      images: [
        'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/3993467/pexels-photo-3993467.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/3993398/pexels-photo-3993398.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Moisturizing Face Cream',
      price: 290,
      stock: 50,
      description: 'Deep moisturizing face cream with shea butter and ceramides. 48-hour hydration, non-greasy formula. For dry to normal skin.',
      images: [
        'https://images.pexels.com/photos/3685523/pexels-photo-3685523.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/3737586/pexels-photo-3737586.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Electric Shaver',
      price: 650,
      stock: 22,
      description: 'Rechargeable electric shaver with 3D floating heads, wet & dry use, and pop-up trimmer. Close shave with zero irritation.',
      images: [
        'https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/3785170/pexels-photo-3785170.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Makeup Brush Set (12pcs)',
      price: 350,
      stock: 30,
      description: 'Professional 12-piece makeup brush set with synthetic bristles and leather case. Includes foundation, blush, eyeshadow, and lip brushes.',
      images: [
        'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1115128/pexels-photo-1115128.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/2587370/pexels-photo-2587370.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Natural Lip Balm Set',
      price: 120,
      stock: 65,
      description: 'Set of 4 organic lip balms with beeswax and coconut oil. Flavors: Cherry, Mint, Honey, Vanilla. Long-lasting moisture.',
      images: [
        'https://images.pexels.com/photos/3373745/pexels-photo-3373745.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/2113855/pexels-photo-2113855.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1029896/pexels-photo-1029896.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Perfume Eau de Parfum 100ml',
      price: 890,
      stock: 16,
      description: 'Luxury eau de parfum with notes of bergamot, jasmine, and sandalwood. Long-lasting fragrance for special occasions.',
      images: [
        'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/3059609/pexels-photo-3059609.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/755992/pexels-photo-755992.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
  ],

  'sports-outdoors': [
    {
      name: 'Yoga Mat Premium',
      price: 380,
      stock: 30,
      description: 'Extra thick 6mm yoga mat with non-slip surface and carrying strap. Eco-friendly TPE material. Perfect for yoga, pilates, and stretching.',
      images: [
        'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/4498606/pexels-photo-4498606.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Adjustable Dumbbell Set',
      price: 1800,
      stock: 8,
      description: 'Adjustable dumbbell set from 5 to 25 kg. Quick-change weight system. Replaces 15 pairs of dumbbells. Space-saving design.',
      images: [
        'https://images.pexels.com/photos/4164761/pexels-photo-4164761.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/4162485/pexels-photo-4162485.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/949131/pexels-photo-949131.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Camping Tent 4-Person',
      price: 2200,
      stock: 6,
      description: 'Waterproof 4-person camping tent with easy setup, ventilation windows, and rain fly. Perfect for family camping trips.',
      images: [
        'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1309586/pexels-photo-1309586.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/2666598/pexels-photo-2666598.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Cycling Helmet',
      price: 420,
      stock: 18,
      description: 'Lightweight cycling helmet with 18 ventilation holes, adjustable fit system, and removable visor. Safety certified.',
      images: [
        'https://images.pexels.com/photos/5807559/pexels-photo-5807559.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/5384538/pexels-photo-5384538.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/161172/cycling-bike-trail-sport-161172.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Resistance Bands Set',
      price: 220,
      stock: 42,
      description: 'Set of 5 resistance bands with different tension levels. Includes door anchor, handles, and ankle straps. Full body workout anywhere.',
      images: [
        'https://images.pexels.com/photos/4498294/pexels-photo-4498294.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/4498603/pexels-photo-4498603.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/3076516/pexels-photo-3076516.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Sports Water Bottle 1L',
      price: 150,
      stock: 60,
      description: 'BPA-free sports water bottle with motivational time markers, leak-proof lid, and carry strap. Stay hydrated during workouts.',
      images: [
        'https://images.pexels.com/photos/1342529/pexels-photo-1342529.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/4720236/pexels-photo-4720236.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/3621185/pexels-photo-3621185.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Hiking Backpack 45L',
      price: 780,
      stock: 12,
      description: 'Durable 45L hiking backpack with rain cover, hydration compatible, and multiple compartments. Ergonomic design for long trails.',
      images: [
        'https://images.pexels.com/photos/868097/pexels-photo-868097.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/2526025/pexels-photo-2526025.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/2393816/pexels-photo-2393816.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
  ],

  books: [
    {
      name: 'Atomic Habits',
      price: 220,
      stock: 40,
      description: 'By James Clear. An easy & proven way to build good habits and break bad ones. #1 New York Times bestseller with over 10 million copies sold.',
      images: [
        'https://images.pexels.com/photos/1741230/pexels-photo-1741230.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/256431/pexels-photo-256431.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'The Psychology of Money',
      price: 195,
      stock: 35,
      description: 'By Morgan Housel. Timeless lessons on wealth, greed, and happiness. 19 short stories exploring the strange ways people think about money.',
      images: [
        'https://images.pexels.com/photos/3943716/pexels-photo-3943716.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/210600/pexels-photo-210600.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Clean Code',
      price: 350,
      stock: 15,
      description: 'By Robert C. Martin. A handbook of agile software craftsmanship. Essential reading for every programmer who wants to write better code.',
      images: [
        'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/879109/pexels-photo-879109.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Deep Work',
      price: 210,
      stock: 28,
      description: 'By Cal Newport. Rules for focused success in a distracted world. Learn to concentrate without distraction on cognitively demanding tasks.',
      images: [
        'https://images.pexels.com/photos/3747468/pexels-photo-3747468.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/2228580/pexels-photo-2228580.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/694740/pexels-photo-694740.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'Think and Grow Rich',
      price: 175,
      stock: 32,
      description: 'By Napoleon Hill. The classic personal development book that has changed millions of lives. 13 principles for achieving your goals.',
      images: [
        'https://images.pexels.com/photos/904616/pexels-photo-904616.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1005324/pexels-photo-1005324.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1130980/pexels-photo-1130980.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
    {
      name: 'The Lean Startup',
      price: 240,
      stock: 20,
      description: 'By Eric Ries. How constant innovation creates radically successful businesses. The definitive guide for entrepreneurs.',
      images: [
        'https://images.pexels.com/photos/7376/startup-photos.jpg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&w=600&h=600&fit=crop',
        'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&w=600&h=600&fit=crop',
      ],
    },
  ],
};

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB for seeding...');

    // 1) إنشاء أو إيجاد Seller + Admin
    let seller = await User.findOne({ email: 'seller@swiftshop.com' });
    if (!seller) {
      const passwordHash = await bcrypt.hash('123456', 10);
      seller = await User.create({
        name: 'SwiftShop Demo Seller',
        email: 'seller@swiftshop.com',
        passwordHash,
        role: 'seller',
        isVerified: true,
        isActive: true,
      });
      console.log('👤 Created demo seller: seller@swiftshop.com / 123456');
    } else {
      console.log('👤 Using existing seller:', seller.email);
    }

    let admin = await User.findOne({ email: 'admin@swiftshop.com' });
    if (!admin) {
      const passwordHash = await bcrypt.hash('admin123', 10);
      admin = await User.create({
        name: 'SwiftShop Admin',
        email: 'admin@swiftshop.com',
        passwordHash,
        role: 'admin',
        isVerified: true,
        isActive: true,
      });
      console.log('👑 Created admin: admin@swiftshop.com / admin123');
    } else {
      console.log('👑 Using existing admin:', admin.email);
    }

    // 2) مسح البيانات القديمة
    await Category.deleteMany({});
    await Product.deleteMany({});
    console.log('🗑️  Cleared old categories and products.');

    // 3) إنشاء الكاتيجوريز
    const createdCategories = await Category.insertMany(categoriesData);
    console.log(`📂 Created ${createdCategories.length} categories.`);

    // 4) إنشاء المنتجات
    let totalProducts = 0;

    for (const category of createdCategories) {
      const items = productNames[category.slug] || [];
      const productsToInsert = items.map((item) => ({
        sellerId: seller._id,
        name: item.name,
        slug:
          item.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '') +
          '-' +
          Math.random().toString(36).substring(2, 7),
        description: item.description,
        price: item.price,
        category: category._id,
        images: item.images,
        stock: item.stock,
        isActive: true,
      }));

      await Product.insertMany(productsToInsert);
      totalProducts += productsToInsert.length;
      console.log(`  📦 Added ${productsToInsert.length} products → "${category.name}"`);
    }

    console.log(`\n🎉 Seeding completed successfully!`);
    console.log(`   📊 Total products: ${totalProducts}`);
    console.log(`   📂 Total categories: ${createdCategories.length}`);
    console.log(`\n🔑 Demo Accounts:`);
    console.log(`   Seller: seller@swiftshop.com / 123456`);
    console.log(`   Admin:  admin@swiftshop.com / admin123`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
    process.exit(1);
  }
};

seed();