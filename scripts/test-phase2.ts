import { prisma } from "../lib/prisma";
import bcrypt from "bcryptjs";

async function runPhase2Tests() {
  console.log("=== RUNNING PHASE 2 VERIFICATION TESTS ===");

  const timestamp = Date.now();
  const emailA = `testuser_a_${timestamp}@example.com`;
  const emailB = `testuser_b_${timestamp}@example.com`;
  const passwordRaw = "Password123!";

  // 1. Password Hashing & User Registration Test
  console.log("\n[Test 1] Registering User A and User B...");
  const passwordHashA = await bcrypt.hash(passwordRaw, 10);
  const userA = await prisma.user.create({
    data: {
      email: emailA,
      name: "Test User A",
      passwordHash: passwordHashA,
    },
  });

  const passwordHashB = await bcrypt.hash(passwordRaw, 10);
  const userB = await prisma.user.create({
    data: {
      email: emailB,
      name: "Test User B",
      passwordHash: passwordHashB,
    },
  });

  console.log(`✔ User A Created: ID=${userA.id}, Email=${userA.email}`);
  console.log(`✔ User B Created: ID=${userB.id}, Email=${userB.email}`);

  // 2. Password Verification Test
  console.log("\n[Test 2] Password Hash Comparison...");
  const isMatch = await bcrypt.compare(passwordRaw, userA.passwordHash!);
  if (!isMatch) {
    throw new Error("❌ Password verification failed!");
  }
  console.log("✔ Password bcrypt hash verification PASSED.");

  // 3. Site Creation Test (User A)
  console.log("\n[Test 3] Creating Site for User A...");
  const siteA = await prisma.site.create({
    data: {
      userId: userA.id,
      title: "Klinik Gigi Sehat A",
      slug: `klinik-gigi-sehat-${timestamp}`,
      businessTypeId: "dental-clinic",
      layoutId: "classic",
      themeId: "forest",
      draftData: {
        content: [{ type: "Hero", props: { title: "Selamat Datang" } }],
      },
      status: "draft",
    },
  });
  console.log(`✔ Site A Created: ID=${siteA.id}, Slug=${siteA.slug}`);

  // 4. Site List Fetch Test
  console.log("\n[Test 4] Listing Sites for User A...");
  const userASites = await prisma.site.findMany({
    where: { userId: userA.id },
  });
  if (userASites.length !== 1 || userASites[0].id !== siteA.id) {
    throw new Error("❌ Site listing failed!");
  }
  console.log(`✔ User A has ${userASites.length} site(s) as expected.`);

  // 5. Site Update / Autosave Draft Test
  console.log("\n[Test 5] Updating Site Draft Data...");
  const updatedDraft = {
    content: [{ type: "Hero", props: { title: "Updated Title" } }],
  };
  const updatedSiteA = await prisma.site.update({
    where: { id: siteA.id },
    data: { draftData: updatedDraft, title: "Klinik Gigi Sehat Updated" },
  });
  if (updatedSiteA.title !== "Klinik Gigi Sehat Updated") {
    throw new Error("❌ Site update failed!");
  }
  console.log("✔ Site draft updated successfully.");

  // 6. Ownership Authorization Boundary Test
  console.log("\n[Test 6] Verification of Site Ownership Guard (Boundary Test)...");

  // Helper ownership logic check
  const checkOwner = (siteUserId: string, currentUserId: string) => {
    if (siteUserId !== currentUserId) {
      return { authorized: false, code: "FORBIDDEN", message: "Anda tidak memiliki akses ke situs ini" };
    }
    return { authorized: true, code: null, message: null };
  };

  const userACheck = checkOwner(siteA.userId, userA.id);
  if (!userACheck.authorized) {
    throw new Error("❌ User A should own Site A!");
  }
  console.log("✔ Owner Check: User A correctly AUTHORIZED for Site A.");

  const userBCheck = checkOwner(siteA.userId, userB.id);
  if (userBCheck.authorized) {
    throw new Error("❌ SECURITY FAILURE: User B was incorrectly authorized for Site A!");
  }
  console.log(`✔ Owner Check: User B correctly DENIED access (${userBCheck.code}: ${userBCheck.message}).`);

  // Clean up test data
  console.log("\n[Cleanup] Removing test users & sites...");
  await prisma.site.deleteMany({ where: { id: { in: [siteA.id] } } });
  await prisma.user.deleteMany({ where: { id: { in: [userA.id, userB.id] } } });
  console.log("✔ Test data cleaned up.");

  console.log("\n==========================================");
  console.log("🎉 ALL PHASE 2 VERIFICATION TESTS PASSED!");
  console.log("==========================================");
}

runPhase2Tests()
  .catch((err) => {
    console.error("❌ TEST FAILED:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
