import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";
import bcrypt from "bcryptjs";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "dev@instanpage.test" },
    update: {
      passwordHash: await bcrypt.hash("password123", 10),
      emailVerified: new Date(),
    },
    create: {
      email: "dev@instanpage.test",
      name: "Dev Tester",
      role: "user",
      passwordHash: await bcrypt.hash("password123", 10),
      emailVerified: new Date(),
    },
  });

  const site = await prisma.site.upsert({
    where: { slug: "dev-test-site" },
    update: {},
    create: {
      userId: user.id,
      slug: "dev-test-site",
      title: "Dev Test Site",
      status: "draft",
      businessTypeId: "klinik-gigi",
      layoutId: "classic",
      themeId: "default",
      draftData: {},
    },
  });

  console.log({ userId: user.id, siteId: site.id });
}

main().finally(async () => {
  await prisma.$disconnect();
  await pool.end();
});