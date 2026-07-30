import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "dev@instanpage.test" },
    update: {},
    create: { email: "dev@instanpage.test", name: "Dev Tester", role: "user" },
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

main().finally(() => prisma.$disconnect());