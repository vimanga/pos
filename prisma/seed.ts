// prisma/seed.ts
import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clean existing data
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  // Create admin user
  const adminPasswordHash = await bcrypt.hash("Admin@123456", 12);
  const admin = await prisma.user.create({
    data: {
      firstName: "Admin",
      lastName: "User",
      email: "admin@example.com",
      passwordHash: adminPasswordHash,
      role: Role.ADMIN,
    },
  });
  console.log(`✅ Created admin user: ${admin.email}`);

  // Create regular user
  const userPasswordHash = await bcrypt.hash("User@123456", 12);
  const user = await prisma.user.create({
    data: {
      firstName: "John",
      lastName: "Doe",
      email: "user@example.com",
      passwordHash: userPasswordHash,
      role: Role.USER,
    },
  });
  console.log(`✅ Created regular user: ${user.email}`);

  // Create sample products
  const products = await prisma.product.createMany({
    data: [
      {
        name: "Wireless Noise-Cancelling Headphones",
        description:
          "Premium over-ear headphones with 30-hour battery life, adaptive noise cancellation, and Hi-Res Audio certification. Features multipoint Bluetooth connectivity for seamless device switching.",
        price: 349.99,
      },
      {
        name: "Mechanical Keyboard Pro",
        description:
          "Compact 75% mechanical keyboard with hot-swappable switches, per-key RGB backlighting, and aircraft-grade aluminum chassis. Compatible with Windows and macOS.",
        price: 189.0,
      },
      {
        name: "Ultra-Wide Curved Monitor",
        description:
          "34-inch curved ultrawide QHD display with 144Hz refresh rate, 1ms response time, and HDR400. Perfect for productivity and immersive gaming.",
        price: 699.99,
      },
      {
        name: "Ergonomic Office Chair",
        description:
          "Fully adjustable ergonomic chair with lumbar support, 4D armrests, breathable mesh back, and seat depth adjustment. Supports up to 300 lbs.",
        price: 459.0,
      },
      {
        name: "Portable SSD 2TB",
        description:
          "High-speed portable solid state drive with USB-C 3.2 Gen2 interface delivering up to 1050 MB/s read speed. Rugged, drop-resistant design with hardware encryption.",
        price: 149.99,
      },
      {
        name: "Smart Standing Desk",
        description:
          "Electric height-adjustable standing desk with memory presets, anti-collision technology, and integrated cable management. Available in multiple sizes and finishes.",
        price: 849.0,
      },
      {
        name: "Webcam 4K Pro",
        description:
          "Professional 4K webcam with Sony STARVIS sensor, built-in ring light, AI-powered background replacement, and dual noise-cancelling microphones.",
        price: 199.99,
      },
      {
        name: "USB-C Docking Station",
        description:
          "14-in-1 Thunderbolt 4 docking station supporting dual 4K displays, 96W laptop charging, 2.5Gbps Ethernet, and multiple USB-A/C ports.",
        price: 249.0,
      },
    ],
  });
  console.log(`✅ Created ${products.count} products`);

  console.log("\n🎉 Seeding complete!\n");
  console.log("Test accounts:");
  console.log("  Admin → admin@example.com / Admin@123456");
  console.log("  User  → user@example.com  / User@123456");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
