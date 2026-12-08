const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Pranav Tech rich electronics catalog...");

  // Clean existing
  await prisma.review.deleteMany({});
  await prisma.orderItem.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});
  await prisma.user.deleteMany({});

  // Create Users
  const adminPassword = await bcrypt.hash("admin123", 10);
  await prisma.user.create({
    data: {
      name: "Pranav Store Admin",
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

  // Create Categories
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

  const products = [
    {
      title: "Apple iPhone 15 (Blue, 128 GB)",
      brand: "Apple",
      badge: "Bestseller",
      isFeatured: true,
      description:
        "Super Retina XDR display, Dynamic Island, 48MP main camera with 2x Telephoto, A16 Bionic chip, and USB-C connectivity for effortless charging.",
      highlights: JSON.stringify([
        "6.1-inch Super Retina XDR OLED Display",
        "48MP Main + 12MP Ultra Wide Dual Camera",
        "A16 Bionic 6-Core Processor",
        "Ceramic Shield Front & IP68 Water Resistance",
      ]),
      specs: JSON.stringify({
        Processor: "Apple A16 Bionic",
        Display: "6.1-inch Super Retina XDR",
        Storage: "128 GB NVMe",
        Camera: "48MP + 12MP Dual Rear / 12MP Front",
        Connectivity: "5G, Wi-Fi 6, Bluetooth 5.3, USB-C",
        Warranty: "1 Year Apple Official Warranty",
      }),
      price: 69999,
      stock: 40,
      rating: 4.8,
      categoryId: catMobiles.id,
      imageUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Samsung Galaxy S24 Ultra 5G (Titanium Gray, 256 GB)",
      brand: "Samsung",
      badge: "Flagship",
      isFeatured: true,
      description:
        "Galaxy AI powered flagship with 200MP Quad Telephoto camera, Snapdragon 8 Gen 3, titanium frame, and built-in S Pen precision.",
      highlights: JSON.stringify([
        "6.8-inch QHD+ Dynamic AMOLED 2X 120Hz",
        "200MP Quad Telephoto Camera with 100x Space Zoom",
        "Snapdragon 8 Gen 3 for Galaxy",
        "Integrated S Pen & Galaxy AI Suite",
      ]),
      specs: JSON.stringify({
        Processor: "Snapdragon 8 Gen 3 Mobile Platform",
        Display: "6.8-inch Dynamic AMOLED 2X (120Hz)",
        RAM_Storage: "12 GB RAM / 256 GB UFS 4.0",
        Battery: "5000 mAh with 45W Super Fast Charging",
        Build: "Titanium Armor Frame + Gorilla Armor",
        Warranty: "1 Year Samsung India Warranty",
      }),
      price: 119999,
      stock: 25,
      rating: 4.9,
      categoryId: catMobiles.id,
      imageUrl: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
      brand: "Sony",
      badge: "Top Rated",
      isFeatured: true,
      description:
        "Industry-leading Active Noise Cancelling powered by dual processors and 8 microphones, 30-hour battery life, and multipoint Bluetooth.",
      highlights: JSON.stringify([
        "Integrated Processor V1 + QN1 HD Noise Cancelling",
        "30 Hours Battery + 3-Min Quick Charge (3 Hrs)",
        "4 Beamforming Mics for Crystal Clear Calls",
        "Multipoint Connection & Speak-to-Chat",
      ]),
      specs: JSON.stringify({
        Driver_Unit: "30mm Carbon Fiber Composite",
        Battery_Life: "Up to 30 Hours (ANC On)",
        Bluetooth: "Bluetooth 5.2 (LDAC, AAC, SBC)",
        Weight: "250 grams",
        Charging: "USB-C PD Fast Charge",
        Warranty: "1 Year Sony India Warranty",
      }),
      price: 26990,
      stock: 35,
      rating: 4.7,
      categoryId: catAudio.id,
      imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Apple Watch Series 9 GPS 45mm Midnight",
      brand: "Apple",
      badge: "Popular",
      isFeatured: false,
      description:
        "Powered by S9 SiP chip with double tap gesture, 2000-nit Always-On Retina display, Blood Oxygen, and ECG health tracking.",
      highlights: JSON.stringify([
        "45mm Always-On Retina LTPO OLED (2000 nits)",
        "S9 SiP with Double Tap Gesture Control",
        "ECG, Blood Oxygen & Crash Detection",
        "Water Resistant up to 50 meters",
      ]),
      specs: JSON.stringify({
        Chip: "Apple S9 SiP 64-bit Dual Core",
        Case_Size: "45mm Midnight Aluminum",
        Display_Brightness: "Up to 2000 nits",
        Sensors: "Optical Heart, ECG, Temp, SpO2",
        Battery: "Up to 18 Hours (36h Low Power)",
        Warranty: "1 Year Apple Official Warranty",
      }),
      price: 41900,
      stock: 30,
      rating: 4.8,
      categoryId: catWearables.id,
      imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Apple MacBook Air M3 (16 GB / 512 GB SSD)",
      brand: "Apple",
      badge: "Creator Choice",
      isFeatured: true,
      description:
        "Ultra-thin fanless powerhouse with Apple M3 8-core CPU, 10-core GPU, Liquid Retina display, MagSafe 3, and 18-hour battery life.",
      highlights: JSON.stringify([
        "Apple M3 Chip (8-Core CPU / 10-Core GPU)",
        "13.6-inch Liquid Retina Display (500 nits)",
        "16 GB Unified Memory + 512 GB SSD",
        "Fanless Silent Design + 1080p FaceTime HD",
      ]),
      specs: JSON.stringify({
        Processor: "Apple M3 (8-Core CPU, 10-Core GPU)",
        Memory_Storage: "16 GB Unified RAM / 512 GB SSD",
        Display: "13.6-inch Liquid Retina (2560x1664)",
        Ports: "MagSafe 3, 2x Thunderbolt / USB 4, 3.5mm Jack",
        Battery: "Up to 18 Hours Video Playback",
        Warranty: "1 Year AppleCare Standard",
      }),
      price: 124900,
      stock: 14,
      rating: 4.9,
      categoryId: catElectronics.id,
      imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "boAt Rockerz 450 Bluetooth Headset (Luscious Black)",
      brand: "boAt",
      badge: "Value Pick",
      isFeatured: false,
      description:
        "40mm dynamic drivers for punchy HD bass, lightweight ergonomic earcups, 15 hours playback, and dual Bluetooth + AUX modes.",
      highlights: JSON.stringify([
        "40mm Dynamic Drivers for Signature Bass",
        "Up to 15 Hours Non-Stop Playback",
        "Dual Connectivity: Bluetooth v5.0 & AUX",
        "Adaptive Ergonomic Padded Earcups",
      ]),
      specs: JSON.stringify({
        Drivers: "40mm Dynamic Drivers",
        Battery: "300 mAh (15 Hours Playback)",
        Connectivity: "Bluetooth v5.0 + 3.5mm AUX",
        Weight: "168 grams",
        Warranty: "1 Year boAt India Warranty",
      }),
      price: 1299,
      stock: 150,
      rating: 4.3,
      categoryId: catAudio.id,
      imageUrl: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "LG 34-inch UltraWide WQHD Curved Gaming Monitor",
      brand: "LG",
      badge: "Pro Display",
      isFeatured: false,
      description:
        "Immersive 21:9 UltraWide WQHD (3440x1440) curved display with 160Hz refresh rate, 1ms MBR, HDR10, and AMD FreeSync Premium.",
      highlights: JSON.stringify([
        "34-inch 21:9 Curved WQHD (3440 x 1440)",
        "160Hz Refresh Rate & 1ms Motion Blur Reduction",
        "sRGB 99% Color Gamut + HDR10 Support",
        "AMD FreeSync Premium & Height-Adjustable Stand",
      ]),
      specs: JSON.stringify({
        Resolution: "3440 x 1440 (UWQHD 21:9)",
        Refresh_Rate: "160Hz",
        Response_Time: "1ms MBR",
        Ports: "2x HDMI, 1x DisplayPort 1.4, Headphone Out",
        Warranty: "3 Years LG On-Site Warranty",
      }),
      price: 36999,
      stock: 20,
      rating: 4.7,
      categoryId: catElectronics.id,
      imageUrl: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "JBL Flip 6 Wireless 30W Portable Bluetooth Speaker",
      brand: "JBL",
      badge: "Outdoor Hit",
      isFeatured: false,
      description:
        "IP67 waterproof and dustproof portable speaker featuring a 2-way speaker system, dual passive radiators, and 12 hours playtime.",
      highlights: JSON.stringify([
        "30W RMS Racetrack Woofer + Separate Tweeter",
        "IP67 Waterproof & Dustproof Rugged Design",
        "12 Hours Playtime on Single Charge",
        "PartyBoost Multi-Speaker Pairing",
      ]),
      specs: JSON.stringify({
        Output_Power: "30W RMS (20W Woofer + 10W Tweeter)",
        Protection: "IP67 Waterproof & Dustproof",
        Bluetooth: "Bluetooth 5.1",
        Battery: "4800 mAh (12 Hours Playtime)",
        Warranty: "1 Year Harman India Warranty",
      }),
      price: 8999,
      stock: 80,
      rating: 4.5,
      categoryId: catAudio.id,
      imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Apple iPad Air M2 11-inch (Wi-Fi, 128 GB, Space Gray)",
      brand: "Apple",
      badge: "New Launch",
      isFeatured: false,
      description:
        "Redesigned with the blazing Apple M2 chip, landscape 12MP Ultra Wide front camera with Center Stage, and Apple Pencil Pro support.",
      highlights: JSON.stringify([
        "11-inch Liquid Retina Display with P3 Wide Color",
        "Apple M2 Chip with 8-Core CPU & 9-Core GPU",
        "Landscape 12MP Ultra Wide Front Camera",
        "Wi-Fi 6E & USB-C Fast Data Transfer",
      ]),
      specs: JSON.stringify({
        Processor: "Apple M2 Chip",
        Display: "11-inch Liquid Retina IPS",
        Storage: "128 GB",
        Connectivity: "Wi-Fi 6E, Bluetooth 5.3, USB-C",
        Warranty: "1 Year Apple Official Warranty",
      }),
      price: 59900,
      stock: 22,
      rating: 4.8,
      categoryId: catMobiles.id,
      imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "ASUS ROG Zephyrus G14 OLED (Ryzen 9 / RTX 4060 / 16 GB)",
      brand: "ASUS",
      badge: "Gaming Beast",
      isFeatured: true,
      description:
        "CNC-milled aluminum gaming ultrabook with 3K 120Hz Nebula OLED display, AMD Ryzen 9 8945HS, and NVIDIA GeForce RTX 4060.",
      highlights: JSON.stringify([
        "14-inch 3K (2880x1800) 120Hz ROG Nebula OLED",
        "AMD Ryzen 9 8945HS + NVIDIA RTX 4060 8GB",
        "16 GB LPDDR5X RAM + 1 TB PCIe 4.0 SSD",
        "CNC Aluminum Unibody (1.5 kg Ultralight)",
      ]),
      specs: JSON.stringify({
        CPU: "AMD Ryzen 9 8945HS (8C/16T)",
        GPU: "NVIDIA GeForce RTX 4060 8GB GDDR6",
        Display: "14-inch 3K 120Hz OLED (0.2ms)",
        RAM_Storage: "16 GB LPDDR5X / 1 TB NVMe SSD",
        Warranty: "1 Year ASUS Global Warranty",
      }),
      price: 154990,
      stock: 9,
      rating: 4.9,
      categoryId: catElectronics.id,
      imageUrl: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "OnePlus 12 5G (Flowy Emerald, 16 GB / 512 GB)",
      brand: "OnePlus",
      badge: "Fast Charge",
      isFeatured: false,
      description:
        "4th Gen Hasselblad Camera for Mobile, Snapdragon 8 Gen 3, 2K 120Hz ProXDR display, and 100W SUPERVOOC charging.",
      highlights: JSON.stringify([
        "6.82-inch 2K 120Hz ProXDR LTPO AMOLED",
        "50MP Sony LYT-808 + 64MP 3x Periscope Hasselblad",
        "100W SUPERVOOC + 50W AIRVOOC Wireless",
        "Snapdragon 8 Gen 3 with Cryo-Velocity Cooling",
      ]),
      specs: JSON.stringify({
        Processor: "Qualcomm Snapdragon 8 Gen 3",
        Memory: "16 GB LPDDR5X / 512 GB UFS 4.0",
        Battery: "5400 mAh + 100W Wired Charger Included",
        Display: "6.82-inch 2K 120Hz AMOLED (4500 nits)",
        Warranty: "1 Year OnePlus India Warranty",
      }),
      price: 69999,
      stock: 32,
      rating: 4.7,
      categoryId: catMobiles.id,
      imageUrl: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Garmin Fenix 7 Pro Solar Multisport GPS Smartwatch",
      brand: "Garmin",
      badge: "Endurance",
      isFeatured: false,
      description:
        "Rugged multisport GPS smartwatch with Power Glass solar charging lens, built-in LED flashlight, and multi-band GNSS accuracy.",
      highlights: JSON.stringify([
        "Power Glass Solar Charging (Up to 22 Days Battery)",
        "Built-In Variable Intensity LED Flashlight",
        "Multi-Band GPS with SatIQ Technology",
        "10 ATM Water Rating & Titanium Bezel",
      ]),
      specs: JSON.stringify({
        Case_Material: "Fiber-Reinforced Polymer + Titanium",
        Battery: "Up to 22 Days Smartwatch Mode",
        Water_Resistance: "10 ATM (100 meters)",
        Navigation: "Multi-Band GPS, GLONASS, Galileo",
        Warranty: "2 Years Garmin India Warranty",
      }),
      price: 82990,
      stock: 11,
      rating: 4.8,
      categoryId: catWearables.id,
      imageUrl: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Keychron K2 Pro QMK/VIA Wireless Mechanical Keyboard",
      brand: "Keychron",
      badge: "Developer Pick",
      isFeatured: false,
      description:
        "75% layout custom mechanical keyboard with QMK/VIA programmability, hot-swappable tactile switches, PBT keycaps, and Mac/Windows support.",
      highlights: JSON.stringify([
        "QMK/VIA Open-Source Key Remapping",
        "Hot-Swappable PCB (3-pin & 5-pin Switches)",
        "Double-Shot OSA PBT Keycaps",
        "Bluetooth 5.1 (3 Devices) + USB-C Wired",
      ]),
      specs: JSON.stringify({
        Layout: "75% Compact (84 Keys)",
        Switches: "Keychron K Pro Brown (Hot-Swappable)",
        Battery: "4000 mAh Rechargeable Li-Po",
        Compatibility: "macOS, Windows, Linux",
        Warranty: "1 Year Keychron India Warranty",
      }),
      price: 9499,
      stock: 45,
      rating: 4.8,
      categoryId: catAppliances.id,
      imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Logitech MX Master 3S Wireless Performance Mouse",
      brand: "Logitech",
      badge: "Bestseller",
      isFeatured: false,
      description:
        "8000 DPI Darkfield sensor that tracks on glass, ultra-quiet tactile clicks, MagSpeed electromagnetic scroll wheel, and multi-OS Flow.",
      highlights: JSON.stringify([
        "MagSpeed Electromagnetic Wheel (1,000 lines/sec)",
        "8000 DPI Track-on-Glass Optical Sensor",
        "Quiet Clicks (90% Less Noise)",
        "USB-C Quick Charge (70 Days Battery)",
      ]),
      specs: JSON.stringify({
        Sensor: "8000 DPI Darkfield High Precision",
        Connectivity: "Bluetooth Low Energy + Logi Bolt USB",
        Battery: "500 mAh (Up to 70 Days)",
        Buttons: "7 Customizable Buttons",
        Warranty: "1 Year Logitech Hardware Warranty",
      }),
      price: 8995,
      stock: 60,
      rating: 4.9,
      categoryId: catAppliances.id,
      imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Dyson V12 Detect Slim Cordless Vacuum Cleaner",
      brand: "Dyson",
      badge: "Smart Home",
      isFeatured: false,
      description:
        "Lightweight cordless vacuum with Fluffy Optic cleaner head that reveals microscopic dust, piezo sensor particle counting, and LCD readout.",
      highlights: JSON.stringify([
        "Fluffy Optic Cleaner Head Illuminates Micro-Dust",
        "Piezo Sensor Auto-Adjusts Suction Power",
        "Whole-Machine HEPA Filtration (99.99%)",
        "Up to 60 Minutes Fade-Free Suction",
      ]),
      specs: JSON.stringify({
        Suction_Power: "150 AW (Hyperdymium Motor)",
        Runtime: "Up to 60 Minutes (Eco Mode)",
        Filtration: "99.99% down to 0.3 microns",
        Weight: "2.2 kg",
        Warranty: "2 Years Dyson Official Warranty",
      }),
      price: 55900,
      stock: 12,
      rating: 4.7,
      categoryId: catAppliances.id,
      imageUrl: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const createdProducts = [];
  for (const item of products) {
    const p = await prisma.product.create({ data: item });
    createdProducts.push(p);
  }

  // Seed realistic Reviews on top products
  const sampleReviews = [
    {
      productId: createdProducts[0].id,
      userId: demoUser.id,
      authorName: "Rahul Sharma",
      rating: 5,
      title: "Seamless upgrade with USB-C and 48MP camera",
      comment: "Dynamic Island is super handy for live deliveries and music. Camera quality in low light is crisp and battery easily lasts a full workday.",
      verifiedPurchase: true,
    },
    {
      productId: createdProducts[0].id,
      authorName: "Ananya Iyer",
      rating: 5,
      title: "Fast delivery from Pranav Tech",
      comment: "Received sealed unit within 24 hours in Bengaluru. Official Apple warranty activated immediately.",
      verifiedPurchase: true,
    },
    {
      productId: createdProducts[1].id,
      authorName: "Vikram Patel",
      rating: 5,
      title: "Titanium build & anti-reflective screen are unmatched",
      comment: "Reading outdoors is effortless with Gorilla Armor. S Pen notes + Snapdragon 8 Gen 3 speed make this a true productivity powerhouse.",
      verifiedPurchase: true,
    },
    {
      productId: createdProducts[2].id,
      authorName: "Sneha Nair",
      rating: 5,
      title: "Silence on flights and great call clarity",
      comment: "ANC completely blocks cabin noise and office chatter. Multipoint switching between MacBook and phone works reliably.",
      verifiedPurchase: true,
    },
    {
      productId: createdProducts[4].id,
      authorName: "Arjun Mehta",
      rating: 5,
      title: "Silent, fast, and 16GB RAM handles Docker + VS Code easily",
      comment: "Zero fan noise even during heavy builds, and battery comfortably lasts two workdays away from the charger.",
      verifiedPurchase: true,
    },
  ];

  for (const rev of sampleReviews) {
    await prisma.review.create({ data: rev });
  }

  // Create initial demo order
  await prisma.order.create({
    data: {
      userId: demoUser.id,
      customerName: demoUser.name,
      customerEmail: demoUser.email,
      shippingAddress: "Flat 402, Green Glen Layout, Bellandur, Bengaluru, Karnataka 560103",
      totalAmount: createdProducts[0].price + createdProducts[2].price,
      discountAmount: 0,
      status: "PAID",
      items: {
        create: [
          {
            productId: createdProducts[0].id,
            quantity: 1,
            unitPrice: createdProducts[0].price,
          },
          {
            productId: createdProducts[2].id,
            quantity: 1,
            unitPrice: createdProducts[2].price,
          },
        ],
      },
    },
  });

  console.log(`Seeded ${createdProducts.length} products and ${sampleReviews.length} reviews.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
