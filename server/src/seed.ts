import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

dotenv.config();

import userModel from "./models/user";
import categoryModel from "./models/category";
import productModel from "./models/product";
import storeSettingsModel from "./models/storeSettings";
import orderModel from "./models/order";
import cartModel from "./models/cart";

const CATEGORIES = [
  {
    name: "Keyboards",
    description: "Mechanical and wireless keyboards built for typing accuracy and gaming performance.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1200&h=800&fit=crop",
  },
  {
    name: "Mice",
    description: "Ergonomic and gaming mice with precise tracking for work and play.",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1200&h=800&fit=crop",
  },
  {
    name: "Headsets",
    description: "Comfortable headsets with clear microphones and immersive sound.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&h=800&fit=crop",
  },
  {
    name: "Monitors",
    description: "Sharp, color-accurate monitors for productivity, creative work, and gaming.",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=1200&h=800&fit=crop",
  },
  {
    name: "Mousepads & Desk Mats",
    description: "Desk mats and mousepads designed for control, speed, and comfort.",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=1200&h=800&fit=crop",
  },
  {
    name: "Cables & Adapters",
    description: "Reliable USB-C, HDMI, and charging essentials for a clean setup.",
    image: "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=1200&h=800&fit=crop",
  },
  {
    name: "Webcams",
    description: "HD and 4K webcams for meetings, streaming, and content creation.",
    image: "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=1200&h=800&fit=crop",
  },
];

const PRODUCTS = [
  {
    title: "Logitech MX Keys S Wireless Keyboard",
    description:
      "A low-profile wireless keyboard with smart backlighting, laptop-style keys, and multi-device pairing for a refined productivity setup.",
    price: 119.99,
    stock: 35,
    category: "Keyboards",
    thumbnail: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "Keychron K2 Pro Mechanical Keyboard",
    description:
      "A compact 75% mechanical keyboard with hot-swappable switches, RGB backlight, and Mac/Windows compatibility for everyday enthusiasts.",
    price: 99.0,
    stock: 24,
    category: "Keyboards",
    thumbnail: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "Razer BlackWidow V4 Mechanical Gaming Keyboard",
    description:
      "A full-size gaming keyboard with tactile mechanical switches, dedicated macro keys, and per-key RGB lighting.",
    price: 179.99,
    stock: 18,
    category: "Keyboards",
    thumbnail: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "Logitech MX Master 3S Wireless Mouse",
    description:
      "An ergonomic wireless mouse with an 8K DPI sensor, quiet clicks, and MagSpeed scrolling for power users.",
    price: 99.99,
    stock: 42,
    category: "Mice",
    thumbnail: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1563297007-0686b7003af7?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "Razer DeathAdder V3 Gaming Mouse",
    description:
      "A lightweight esports mouse with a 30K optical sensor and an ergonomic right-handed shape built for speed and control.",
    price: 69.99,
    stock: 31,
    category: "Mice",
    thumbnail: "https://images.unsplash.com/photo-1563297007-0686b7003af7?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1563297007-0686b7003af7?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "Logitech G305 Lightspeed Wireless Mouse",
    description:
      "A compact wireless gaming mouse with HERO sensor performance and long battery life in a portable form factor.",
    price: 49.99,
    stock: 55,
    category: "Mice",
    thumbnail: "https://images.unsplash.com/photo-1613141411244-0e4ac259d217?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1613141411244-0e4ac259d217?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1563297007-0686b7003af7?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "Sony WH-1000XM5 Wireless Headphones",
    description:
      "Premium wireless headphones with industry-leading noise cancellation, clear calls, and up to 30 hours of battery life.",
    price: 349.99,
    stock: 14,
    category: "Headsets",
    thumbnail: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "HyperX Cloud II Gaming Headset",
    description:
      "A durable gaming headset with virtual 7.1 surround sound, memory foam ear cushions, and a detachable noise-cancelling mic.",
    price: 99.99,
    stock: 27,
    category: "Headsets",
    thumbnail: "https://images.unsplash.com/photo-1599669454699-248893623440?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1599669454699-248893623440?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "Jabra Evolve2 65 USB-C Wireless Headset",
    description:
      "A professional wireless headset designed for calls and focus work, with a busy light and comfortable all-day fit.",
    price: 229.0,
    stock: 16,
    category: "Headsets",
    thumbnail: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "Dell UltraSharp U2723QE 27-inch 4K USB-C Monitor",
    description:
      "A 27-inch 4K IPS Black monitor with USB-C hub connectivity and excellent color accuracy for professional workflows.",
    price: 619.99,
    stock: 9,
    category: "Monitors",
    thumbnail: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "LG UltraGear 34GP83A-B 34-inch QHD Curved Gaming Monitor",
    description:
      "A 34-inch ultrawide curved gaming monitor with 144Hz refresh rate and Nano IPS color for immersive gameplay.",
    price: 699.99,
    stock: 7,
    category: "Monitors",
    thumbnail: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "ASUS ZenScreen MB16ACV 15.6-inch Portable Monitor",
    description:
      "A slim 15.6-inch Full HD portable monitor with USB-C connectivity, ideal for travel and dual-screen productivity.",
    price: 199.99,
    stock: 22,
    category: "Monitors",
    thumbnail: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "SteelSeries QcK Heavy Large Mousepad",
    description:
      "A thick cloth mousepad with a micro-woven surface for consistent control and a non-slip rubber base.",
    price: 29.99,
    stock: 80,
    category: "Mousepads & Desk Mats",
    thumbnail: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "Logitech Desk Mat Studio Series",
    description:
      "A soft, anti-fray desk mat with a spill-resistant surface that keeps your keyboard and mouse area comfortable and tidy.",
    price: 19.99,
    stock: 64,
    category: "Mousepads & Desk Mats",
    thumbnail: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "Razer Goliathus Extended Chroma Desk Mat",
    description:
      "An extended soft gaming mat with a micro-textured cloth surface for balanced speed and control across your whole desk.",
    price: 59.99,
    stock: 28,
    category: "Mousepads & Desk Mats",
    thumbnail: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "Anker 333 USB-C to USB-C Cable (100W, 6ft)",
    description:
      "A durable braided USB-C cable supporting up to 100W Power Delivery for laptops, tablets, and phones.",
    price: 17.99,
    stock: 150,
    category: "Cables & Adapters",
    thumbnail: "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1601524909162-accb5c5f5a1f?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "Anker 7-in-1 USB-C Hub",
    description:
      "A compact USB-C hub with HDMI, USB-A, SD/microSD, and power delivery pass-through for modern laptops.",
    price: 45.99,
    stock: 48,
    category: "Cables & Adapters",
    thumbnail: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1601524909162-accb5c5f5a1f?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "Belkin Ultra HD HDMI 2.1 Cable (2m)",
    description:
      "A certified HDMI 2.1 cable supporting 4K at 120Hz and 8K at 60Hz for monitors, TVs, and consoles.",
    price: 29.99,
    stock: 72,
    category: "Cables & Adapters",
    thumbnail: "https://images.unsplash.com/photo-1601524909162-accb5c5f5a1f?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1601524909162-accb5c5f5a1f?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "Logitech C920s Pro HD Webcam",
    description:
      "A reliable 1080p webcam with autofocus, dual stereo mics, and a privacy shutter for work calls and streaming.",
    price: 69.99,
    stock: 40,
    category: "Webcams",
    thumbnail: "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1596564309076-01c1868b07a4?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "Logitech Brio 4K Webcam",
    description:
      "A premium 4K webcam with HDR, Windows Hello support, and excellent image quality for professional video.",
    price: 169.99,
    stock: 19,
    category: "Webcams",
    thumbnail: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1596564309076-01c1868b07a4?w=1200&h=800&fit=crop",
    ],
  },
  {
    title: "Razer Kiyo X Full HD Streaming Webcam",
    description:
      "A compact 1080p 30fps streaming webcam with customizable settings, great for creators and remote meetings.",
    price: 59.99,
    stock: 33,
    category: "Webcams",
    thumbnail: "https://images.unsplash.com/photo-1596564309076-01c1868b07a4?w=1200&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1596564309076-01c1868b07a4?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1200&h=800&fit=crop",
    ],
  },
];

const DEMO_USERS = [
  {
    firstName: "Admin",
    lastName: "TechPad",
    email: "admin@techpad.com",
    password: "Admin123!",
    isAdmin: true,
    phone: "+201000000001",
    status: "active",
    emailVerified: true,
    phoneVerified: true,
    addresses: [],
  },
  {
    firstName: "Ahmed",
    lastName: "Hassan",
    email: "customer@techpad.com",
    password: "Customer123!",
    isAdmin: false,
    phone: "+201234567890",
    status: "active",
    emailVerified: true,
    phoneVerified: true,
    addresses: [
      {
        label: "Home" as const,
        isDefault: true,
        street: "12 Tahrir Street",
        building: "5",
        floor: "3",
        apartment: "12",
        area: "Dokki",
        state: "Giza",
        country: "Egypt",
        phone: "+201234567890",
      },
      {
        label: "Office" as const,
        isDefault: false,
        street: "90th North Street",
        building: "Cairo Business Plaza",
        floor: "7",
        apartment: "701",
        area: "New Cairo",
        state: "Cairo",
        country: "Egypt",
        phone: "+201234567890",
      },
    ],
  },
  {
    firstName: "Sara",
    lastName: "Mostafa",
    email: "sara@techpad.com",
    password: "Customer123!",
    isAdmin: false,
    phone: "+201112223334",
    status: "active",
    emailVerified: true,
    phoneVerified: false,
    addresses: [
      {
        label: "Home" as const,
        isDefault: true,
        street: "45 El Nasr Road",
        building: "18",
        floor: "2",
        apartment: "6",
        area: "Nasr City",
        state: "Cairo",
        country: "Egypt",
        phone: "+201112223334",
      },
    ],
  },
];

function roundMoney(value: number) {
  return Math.round(value * 100) / 100;
}

async function seed() {
  try {
    await mongoose.connect(process.env.DATABASE_URL!);
    console.log("Connected to MongoDB");

    const demoEmails = DEMO_USERS.map((u) => u.email.toLowerCase());

    await Promise.all([
      orderModel.deleteMany({}),
      cartModel.deleteMany({}),
      productModel.deleteMany({}),
      categoryModel.deleteMany({}),
      storeSettingsModel.deleteMany({}),
      userModel.deleteMany({ email: { $in: demoEmails } }),
    ]);
    console.log("Cleared existing demo data (orders, carts, products, categories, settings, demo users)");

    const createdCategories = await categoryModel.insertMany(CATEGORIES);
    console.log(`Created ${createdCategories.length} categories`);

    const categoryMap = new Map(createdCategories.map((c) => [c.name, c]));

    const productData = PRODUCTS.map((p) => {
      const category = categoryMap.get(p.category);
      if (!category) {
        throw new Error(`Category not found for product: ${p.title} (${p.category})`);
      }
      return {
        title: p.title,
        description: p.description,
        categoryId: category._id,
        categoryName: category.name,
        thumbnail: p.thumbnail,
        images: p.images,
        price: p.price,
        stock: p.stock,
        totalSales: 0,
        ordersCount: 0,
      };
    });

    const createdProducts = await productModel.insertMany(productData);
    console.log(`Created ${createdProducts.length} products`);

    // Update category product counts
    for (const category of createdCategories) {
      const count = createdProducts.filter(
        (p) => String(p.categoryId) === String(category._id),
      ).length;
      await categoryModel.findByIdAndUpdate(category._id, { numberOfProducts: count });
    }

    // Create demo users
    const createdUsers = [] as any[];
    for (const demo of DEMO_USERS) {
      const hashedPassword = await bcrypt.hash(demo.password, 10);
      const user = await userModel.create({
        ...demo,
        email: demo.email.toLowerCase(),
        password: hashedPassword,
      });
      createdUsers.push(user);
    }
    console.log(`Created ${createdUsers.length} demo users`);

    const customer = createdUsers.find((u) => u.email === "customer@techpad.com");
    const customer2 = createdUsers.find((u) => u.email === "sara@techpad.com");
    if (!customer || !customer2) {
      throw new Error("Demo customers were not created correctly");
    }

    const byTitle = new Map(createdProducts.map((p) => [p.title, p]));
    const pick = (title: string) => {
      const p = byTitle.get(title);
      if (!p) throw new Error(`Missing seeded product: ${title}`);
      return p;
    };

    const orderDefs = [
      {
        user: customer,
        status: "DELIVERED",
        daysAgo: 12,
        items: [
          { product: pick("Logitech MX Master 3S Wireless Mouse"), quantity: 1 },
          { product: pick("Logitech MX Keys S Wireless Keyboard"), quantity: 1 },
        ],
        shipTo: customer.addresses[0],
      },
      {
        user: customer,
        status: "SHIPPED",
        daysAgo: 3,
        items: [
          { product: pick("Sony WH-1000XM5 Wireless Headphones"), quantity: 1 },
          { product: pick("Anker 333 USB-C to USB-C Cable (100W, 6ft)"), quantity: 2 },
        ],
        shipTo: customer.addresses[1],
      },
      {
        user: customer,
        status: "PENDING",
        daysAgo: 1,
        items: [
          { product: pick("Dell UltraSharp U2723QE 27-inch 4K USB-C Monitor"), quantity: 1 },
          { product: pick("Anker 7-in-1 USB-C Hub"), quantity: 1 },
        ],
        shipTo: customer.addresses[0],
      },
      {
        user: customer2,
        status: "DELIVERED",
        daysAgo: 20,
        items: [
          { product: pick("Keychron K2 Pro Mechanical Keyboard"), quantity: 1 },
          { product: pick("SteelSeries QcK Heavy Large Mousepad"), quantity: 1 },
        ],
        shipTo: customer2.addresses[0],
      },
      {
        user: customer2,
        status: "CANCELED",
        daysAgo: 6,
        items: [
          { product: pick("Logitech Brio 4K Webcam"), quantity: 1 },
        ],
        shipTo: customer2.addresses[0],
      },
    ];

    const createdOrders = [] as any[];
    for (const def of orderDefs) {
      const orderItems = def.items.map(({ product, quantity }) => ({
        productTitle: product.title,
        productDescription: product.description,
        productThumbnail: product.thumbnail,
        productImages: product.thumbnail,
        productPrice: product.price,
        quantity,
      }));
      const totalOrderPrice = roundMoney(
        orderItems.reduce((sum, item) => sum + item.productPrice * item.quantity, 0),
      );
      const createdAt = new Date(Date.now() - def.daysAgo * 24 * 60 * 60 * 1000);
      const ship = def.shipTo;

      const order = await orderModel.create({
        orderItems,
        customer: {
          name: `${def.user.firstName} ${def.user.lastName}`,
          email: def.user.email,
          address: `${ship.street}, Building ${ship.building}, Floor ${ship.floor}, Apt ${ship.apartment}`,
          area: ship.area,
          phone: ship.phone || def.user.phone,
          state: ship.state,
          country: ship.country,
          label: ship.label,
        },
        totalOrderPrice,
        status: def.status,
        userId: def.user._id,
        createdAt,
        updatedAt: createdAt,
      });
      createdOrders.push(order);

      // Update product/category sales stats for non-canceled orders
      if (def.status !== "CANCELED") {
        for (const { product, quantity } of def.items) {
          await productModel.findByIdAndUpdate(product._id, {
            $inc: { totalSales: quantity, ordersCount: 1 },
          });
          await categoryModel.findByIdAndUpdate(product.categoryId, {
            $inc: { categorySales: quantity },
          });
        }
      }
    }
    console.log(`Created ${createdOrders.length} orders`);

    // Create an active demo cart for the main customer
    const cartItems = [
      { product: pick("Logitech G305 Lightspeed Wireless Mouse"), quantity: 1 },
      { product: pick("Logitech Desk Mat Studio Series"), quantity: 1 },
      { product: pick("Anker 333 USB-C to USB-C Cable (100W, 6ft)"), quantity: 2 },
    ].map(({ product, quantity }) => ({
      productId: product._id,
      quantity,
      product: {
        title: product.title,
        description: product.description,
        categoryName: product.categoryName,
        categoryId: product.categoryId,
        thumbnail: product.thumbnail,
        price: product.price,
        stock: product.stock,
      },
    }));

    const totalAmount = roundMoney(
      cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    );

    await cartModel.create({
      items: cartItems,
      totalAmount,
      status: "ACTIVE",
      userId: customer._id,
    });
    console.log("Created 1 active demo cart");

    // Create default store settings
    await storeSettingsModel.create({
      country: "Egypt",
      currencyCode: "EGP",
      currencySymbol: "EGP ",
      exchangeRate: 48,
      shippingPrice: 60,
      taxPercentage: 14,
      supportEmail: "support@techpad.com",
      supportPhone: "+201000000000",
      location: "Cairo, Egypt",
      facebookUrl: "https://www.facebook.com/techpad",
      instagramUrl: "https://www.instagram.com/techpad",
      tiktokUrl: "https://www.tiktok.com/@techpad",
      aboutContent:
        "TechPad is a PC accessories store focused on reliable gear for work, gaming, and creators. We curate keyboards, mice, audio, monitors, and desk essentials from trusted brands.",
      privacyContent:
        "We collect only the information needed to process your orders and improve your shopping experience. Your personal data is never sold to third parties.",
      termsContent:
        "By using TechPad, you agree to use the store lawfully and provide accurate account and shipping information. Prices, availability, and promotions may change without prior notice.",
    });
    console.log("Created default store settings");

    console.log("\nSeed completed successfully!");
    console.log(`- ${createdCategories.length} categories`);
    console.log(`- ${createdProducts.length} products`);
    console.log(`- ${createdUsers.length} demo users`);
    console.log(`- ${createdOrders.length} orders`);
    console.log("- 1 active cart");
    console.log("- 1 store settings document");
    console.log("\nDemo credentials:");
    console.log("  Admin:    admin@techpad.com / Admin123!");
    console.log("  Customer: customer@techpad.com / Customer123!");
    console.log("  Customer: sara@techpad.com / Customer123!");
  } catch (error) {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  }
}

seed();