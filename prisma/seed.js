const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Flipkart-style catalog...");

  // Clean existing
  await prisma.orderItem.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});
  await prisma.user.deleteMany({});

  // Create Users
  const adminPassword = await bcrypt.hash("admin123", 10);
  const admin = await prisma.user.create({
    data: {
      name: "Flipkart Seller Admin",
      email: "admin@codec.com",
      passwordHash: adminPassword,
      role: "ADMIN",
    },
  });

  const demoUserPassword = await bcrypt.hash("user123", 10);
  const demoUser = await prisma.user.create({
    data: {
      name: "Rahul Sharma",
      email: "alex@codec.com",
      passwordHash: demoUserPassword,
      role: "USER",
    },
  });

  // Create Categories (Flipkart top navigation)
  const catMobiles = await prisma.category.create({
    data: { name: "Mobiles & Tablets", slug: "mobiles" },
  });
  const catElectronics = await prisma.category.create({
    data: { name: "Laptops & Electronics", slug: "electronics" },
  });
  const catAudio = await prisma.category.create({
    data: { name: "Headphones & Audio", slug: "audio" },
  });
  const catWearables = await prisma.category.create({
    data: { name: "Smartwatches", slug: "wearables" },
  });
  const catAppliances = await prisma.category.create({
    data: { name: "Appliances & Accessories", slug: "appliances" },
  });

  // Create Products with realistic INR pricing
  const products = [
    {
      title: "Apple iPhone 15 (Blue, 128 GB)",
      description: "Super Retina XDR display, Dynamic Island, 48MP main camera with 2x Telephoto, A16 Bionic chip, and USB-C.",
      price: 69999,
      stock: 40,
      rating: 4.7,
      categoryId: catMobiles.id,
      imageUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Samsung Galaxy S24 Ultra 5G (Titanium Gray, 256 GB)",
      description: "Galaxy AI powered with 200MP Quad Telephoto camera, Snapdragon 8 Gen 3, and built-in S Pen.",
      price: 119999,
      stock: 25,
      rating: 4.8,
      categoryId: catMobiles.id,
      imageUrl: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Sony WH-1000XM5 Bluetooth Noise Cancelling Headphones",
      description: "Industry Leading Active Noise Cancelling with 2 processors, 8 mics, 30 hours battery life, and crystal clear call quality.",
      price: 26990,
      stock: 35,
      rating: 4.6,
      categoryId: catAudio.id,
      imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Apple Watch Series 9 GPS 45mm Midnight",
      description: "S9 SiP chip, magical double tap gesture, brightest display up to 2000 nits, and advanced health sensors with ECG.",
      price: 41900,
      stock: 30,
      rating: 4.8,
      categoryId: catWearables.id,
      imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Apple MacBook Air Apple M3 (16 GB/512 GB SSD/macOS)",
      description: "Blazing fast 8-core CPU, 10-core GPU, Liquid Retina display, MagSafe 3 charging, and up to 18 hours battery life.",
      price: 124900,
      stock: 15,
      rating: 4.9,
      categoryId: catElectronics.id,
      imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "boAt Rockerz 450 Bluetooth Headset (Luscious Black)",
      description: "40mm drivers for punchy HD bass, lightweight on-ear design, 15 hours playback, and easy integrated controls.",
      price: 1299,
      stock: 150,
      rating: 4.3,
      categoryId: catAudio.id,
      imageUrl: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "LG 34-inch UltraWide WQHD Curved Gaming Monitor",
      description: "Curved 21:9 WQHD (3440 x 1440) display, 160Hz refresh rate, 1ms MBR, HDR10, and AMD FreeSync Premium.",
      price: 36999,
      stock: 20,
      rating: 4.7,
      categoryId: catElectronics.id,
      imageUrl: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "JBL Flip 6 Wireless 30W Portable Bluetooth Speaker",
      description: "IP67 waterproof and dustproof, 2-way speaker system, 12 hours playtime, PartyBoost compatible.",
      price: 8999,
      stock: 80,
      rating: 4.5,
      categoryId: catAudio.id,
      imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
    },
  ];

  for (const item of products) {
    await prisma.product.create({ data: item });
  }

  // Create initial demo order
  const createdProducts = await prisma.product.findMany({ take: 2 });
  await prisma.order.create({
    data: {
      userId: demoUser.id,
      customerName: demoUser.name,
      customerEmail: demoUser.email,
      shippingAddress: "Flat 402, Green Glen Layout, Bellandur, Bengaluru, Karnataka 560103",
      totalAmount: createdProducts[0].price + createdProducts[1].price,
      status: "PAID",
      items: {
        create: [
          {
            productId: createdProducts[0].id,
            quantity: 1,
            unitPrice: createdProducts[0].price,
          },
          {
            productId: createdProducts[1].id,
            quantity: 1,
            unitPrice: createdProducts[1].price,
          },
        ],
      },
    },
  });

  console.log("Flipkart catalog seeded successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
