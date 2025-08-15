import { Product } from '../types';

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299,
    originalPrice: 399,
    image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Electronics",
    description: "High-quality wireless headphones with active noise cancellation and premium sound quality. Perfect for music lovers and professionals.",
    rating: 4.8,
    reviews: 1247,
    inStock: true,
    features: ["Active Noise Cancellation", "30-hour Battery Life", "Quick Charge", "Premium Drivers"],
    colors: ["Black", "White", "Blue"]
  },
  {
    id: 2,
    name: "Minimalist Watch",
    price: 189,
    image: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Accessories",
    description: "Elegant minimalist watch with premium materials and timeless design. Crafted for the modern professional.",
    rating: 4.6,
    reviews: 892,
    inStock: true,
    features: ["Swiss Movement", "Sapphire Crystal", "Water Resistant", "Premium Leather Strap"],
    colors: ["Black", "Brown", "Navy"]
  },
  {
    id: 3,
    name: "Smart Fitness Tracker",
    price: 149,
    originalPrice: 199,
    image: "https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1034653/pexels-photo-1034653.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1034662/pexels-photo-1034662.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1034654/pexels-photo-1034654.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Electronics",
    description: "Advanced fitness tracker with heart rate monitoring, GPS, and comprehensive health tracking features.",
    rating: 4.7,
    reviews: 2156,
    inStock: true,
    features: ["Heart Rate Monitor", "GPS Tracking", "Sleep Analysis", "7-day Battery"],
    colors: ["Black", "Pink", "Blue", "Green"]
  },
  {
    id: 4,
    name: "Premium Backpack",
    price: 89,
    image: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2422915/pexels-photo-2422915.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Bags",
    description: "Durable and stylish backpack perfect for work, travel, or everyday use. Features multiple compartments and premium materials.",
    rating: 4.5,
    reviews: 634,
    inStock: true,
    features: ["Water Resistant", "Laptop Compartment", "USB Charging Port", "Anti-theft Design"],
    colors: ["Black", "Gray", "Navy"]
  },
  {
    id: 5,
    name: "Wireless Charging Pad",
    price: 59,
    originalPrice: 79,
    image: "https://images.pexels.com/photos/4316730/pexels-photo-4316730.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/4316730/pexels-photo-4316730.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4316731/pexels-photo-4316731.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4316732/pexels-photo-4316732.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Electronics",
    description: "Fast wireless charging pad with sleek design. Compatible with all Qi-enabled devices.",
    rating: 4.4,
    reviews: 456,
    inStock: true,
    features: ["Fast Charging", "LED Indicator", "Non-slip Surface", "Overcharge Protection"],
    colors: ["Black", "White"]
  },
  {
    id: 6,
    name: "Designer Sunglasses",
    price: 129,
    image: "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1031698/pexels-photo-1031698.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1031699/pexels-photo-1031699.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Accessories",
    description: "Stylish designer sunglasses with UV protection and premium frame construction.",
    rating: 4.3,
    reviews: 321,
    inStock: true,
    features: ["UV Protection", "Polarized Lenses", "Lightweight Frame", "Premium Case Included"],
    colors: ["Black", "Tortoise", "Gold"]
  },
  {
    id: 7,
    name: "Portable Speaker",
    price: 79,
    originalPrice: 99,
    image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1649772/pexels-photo-1649772.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1649773/pexels-photo-1649773.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Electronics",
    description: "Compact portable speaker with powerful sound and long battery life. Perfect for outdoor adventures.",
    rating: 4.6,
    reviews: 789,
    inStock: true,
    features: ["Waterproof", "12-hour Battery", "Bluetooth 5.0", "360° Sound"],
    colors: ["Black", "Red", "Blue"]
  },
  {
    id: 8,
    name: "Leather Wallet",
    price: 49,
    image: "https://images.pexels.com/photos/1078958/pexels-photo-1078958.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/1078958/pexels-photo-1078958.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1078959/pexels-photo-1078959.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1078960/pexels-photo-1078960.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1078961/pexels-photo-1078961.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Accessories",
    description: "Handcrafted leather wallet with RFID protection and elegant design. Built to last a lifetime.",
    rating: 4.7,
    reviews: 543,
    inStock: true,
    features: ["RFID Protection", "Genuine Leather", "Multiple Card Slots", "Coin Pocket"],
    colors: ["Brown", "Black", "Tan"]
  },
  {
    id: 9,
    name: "Gaming Mechanical Keyboard",
    price: 159,
    originalPrice: 199,
    image: "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2115258/pexels-photo-2115258.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Electronics",
    description: "Professional gaming keyboard with mechanical switches, RGB backlighting, and programmable keys.",
    rating: 4.9,
    reviews: 1834,
    inStock: true,
    features: ["Mechanical Switches", "RGB Backlighting", "Programmable Keys", "Anti-ghosting"],
    colors: ["Black", "White"]
  },
  {
    id: 10,
    name: "Wireless Mouse",
    price: 69,
    image: "https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2115258/pexels-photo-2115258.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Electronics",
    description: "Ergonomic wireless mouse with precision tracking and long battery life. Perfect for work and gaming.",
    rating: 4.5,
    reviews: 967,
    inStock: true,
    features: ["Ergonomic Design", "Precision Tracking", "Long Battery Life", "Wireless Connectivity"],
    colors: ["Black", "Silver", "Blue"]
  },
  {
    id: 11,
    name: "Travel Duffel Bag",
    price: 119,
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2422915/pexels-photo-2422915.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Bags",
    description: "Spacious travel duffel bag with premium materials and thoughtful organization. Perfect for weekend trips.",
    rating: 4.4,
    reviews: 445,
    inStock: true,
    features: ["Water Resistant", "Multiple Compartments", "Adjustable Straps", "Premium Materials"],
    colors: ["Black", "Navy", "Brown"]
  },
  {
    id: 12,
    name: "Smartphone Stand",
    price: 29,
    originalPrice: 39,
    image: "https://images.pexels.com/photos/4316732/pexels-photo-4316732.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/4316732/pexels-photo-4316732.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4316730/pexels-photo-4316730.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4316731/pexels-photo-4316731.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Accessories",
    description: "Adjustable smartphone stand with premium aluminum construction. Perfect for video calls and media viewing.",
    rating: 4.2,
    reviews: 234,
    inStock: true,
    features: ["Adjustable Angle", "Aluminum Construction", "Non-slip Base", "Universal Compatibility"],
    colors: ["Silver", "Black", "Rose Gold"]
  },
  {
    id: 13,
    name: "Bluetooth Earbuds",
    price: 89,
    originalPrice: 129,
    image: "https://images.pexels.com/photos/8534088/pexels-photo-8534088.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/8534088/pexels-photo-8534088.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Electronics",
    description: "True wireless earbuds with premium sound quality and active noise cancellation. Perfect for daily use.",
    rating: 4.6,
    reviews: 1567,
    inStock: true,
    features: ["True Wireless", "Active Noise Cancellation", "Touch Controls", "Charging Case"],
    colors: ["White", "Black", "Blue"]
  },
  {
    id: 14,
    name: "Laptop Sleeve",
    price: 39,
    image: "https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2422915/pexels-photo-2422915.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Bags",
    description: "Protective laptop sleeve with premium padding and water-resistant exterior. Fits most 13-15 inch laptops.",
    rating: 4.3,
    reviews: 678,
    inStock: true,
    features: ["Water Resistant", "Premium Padding", "Slim Design", "Multiple Sizes"],
    colors: ["Gray", "Black", "Navy"],
    sizes: ["13 inch", "14 inch", "15 inch"]
  },
  {
    id: 15,
    name: "Desk Organizer",
    price: 45,
    image: "https://images.pexels.com/photos/6444/pencil-wood-coffee-cup.jpg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/6444/pencil-wood-coffee-cup.jpg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4316732/pexels-photo-4316732.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Accessories",
    description: "Bamboo desk organizer with multiple compartments for pens, papers, and office supplies. Eco-friendly design.",
    rating: 4.1,
    reviews: 289,
    inStock: true,
    features: ["Bamboo Construction", "Multiple Compartments", "Eco-friendly", "Space Saving"],
    colors: ["Natural", "Dark Brown"]
  },
  {
    id: 16,
    name: "USB-C Hub",
    price: 79,
    originalPrice: 99,
    image: "https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4316730/pexels-photo-4316730.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4316731/pexels-photo-4316731.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4316732/pexels-photo-4316732.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Electronics",
    description: "Multi-port USB-C hub with HDMI, USB 3.0, and power delivery. Essential for modern laptops.",
    rating: 4.7,
    reviews: 892,
    inStock: true,
    features: ["Multiple Ports", "4K HDMI Output", "Power Delivery", "Compact Design"],
    colors: ["Space Gray", "Silver"]
  },
  {
    id: 17,
    name: "Coffee Mug",
    price: 19,
    image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6444/pencil-wood-coffee-cup.jpg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/302900/pexels-photo-302900.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/302901/pexels-photo-302901.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Accessories",
    description: "Premium ceramic coffee mug with ergonomic handle and heat retention design. Perfect for your morning coffee.",
    rating: 4.0,
    reviews: 156,
    inStock: true,
    features: ["Ceramic Construction", "Ergonomic Handle", "Heat Retention", "Dishwasher Safe"],
    colors: ["White", "Black", "Blue", "Red"]
  },
  {
    id: 18,
    name: "Wireless Charger Stand",
    price: 49,
    image: "https://images.pexels.com/photos/4316731/pexels-photo-4316731.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/4316731/pexels-photo-4316731.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4316730/pexels-photo-4316730.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4316732/pexels-photo-4316732.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Electronics",
    description: "Adjustable wireless charging stand with fast charging capability. Perfect for desk or nightstand use.",
    rating: 4.4,
    reviews: 567,
    inStock: true,
    features: ["Fast Charging", "Adjustable Angle", "LED Indicator", "Case Friendly"],
    colors: ["Black", "White"]
  },
  {
    id: 19,
    name: "Messenger Bag",
    price: 99,
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2422915/pexels-photo-2422915.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Bags",
    description: "Classic messenger bag with premium canvas construction and leather accents. Perfect for work or casual use.",
    rating: 4.5,
    reviews: 423,
    inStock: true,
    features: ["Canvas Construction", "Leather Accents", "Adjustable Strap", "Multiple Pockets"],
    colors: ["Khaki", "Navy", "Black"]
  },
  {
    id: 20,
    name: "Tablet Stand",
    price: 35,
    originalPrice: 49,
    image: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4316732/pexels-photo-4316732.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4316730/pexels-photo-4316730.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4316731/pexels-photo-4316731.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Accessories",
    description: "Adjustable tablet stand with 360-degree rotation. Compatible with tablets from 7 to 13 inches.",
    rating: 4.2,
    reviews: 334,
    inStock: true,
    features: ["360° Rotation", "Adjustable Height", "Stable Base", "Universal Compatibility"],
    colors: ["Silver", "Black"]
  }
];

export const categories = ["All", "Electronics", "Accessories", "Bags"];