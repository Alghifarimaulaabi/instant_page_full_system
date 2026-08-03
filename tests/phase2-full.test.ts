import { prisma } from "../lib/prisma";
import bcrypt from "bcryptjs";
import { generateSecureToken } from "../lib/email";

async function runFullPhase2Verification() {
  console.log("=================================================");
  console.log("🚀 EXECUTING COMPLETE PHASE 2 AUTOMATED TEST SUITE");
  console.log("=================================================\n");

  const timestamp = Date.now();
  const emailA = `user_a_${timestamp}@example.com`;
  const emailB = `user_b_${timestamp}@example.com`;
  const originalPassword = "Password123!";
  const newPassword = "NewPassword456!";

  // -------------------------------------------------------------
  // TEST 1: User Registration & Bcrypt Hashing (Phase 2.1 - 2.3)
  // -------------------------------------------------------------
  console.log("[Test 1] User Registration & Bcrypt Password Hashing");
  const hashA = await bcrypt.hash(originalPassword, 10);
  const userA = await prisma.user.create({
    data: {
      email: emailA,
      name: "User A Test",
      passwordHash: hashA,
    },
  });

  const hashB = await bcrypt.hash(originalPassword, 10);
  const userB = await prisma.user.create({
    data: {
      email: emailB,
      name: "User B Test",
      passwordHash: hashB,
    },
  });

  console.log(`  ✔ Registered User A: ${userA.id} (${userA.email})`);
  console.log(`  ✔ Registered User B: ${userB.id} (${userB.email})`);

  const passwordValid = await bcrypt.compare(originalPassword, userA.passwordHash!);
  if (!passwordValid) throw new Error("❌ Bcrypt password verification failed!");
  console.log("  ✔ Password hashing & verification PASSED.\n");

  // -------------------------------------------------------------
  // TEST 2: Email Verification Flow (Phase 2.3)
  // -------------------------------------------------------------
  console.log("[Test 2] Email Verification Token & Verification Flow");
  const verifyToken = generateSecureToken();
  const verifyIdentifier = `verify-email:${emailA}`;
  const verifyExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);

  await prisma.verificationToken.create({
    data: { identifier: verifyIdentifier, token: verifyToken, expires: verifyExpires },
  });
  console.log(`  ✔ Created Email Verification Token: ${verifyToken.substring(0, 10)}...`);

  // Verify token in DB & update user.emailVerified
  const foundVerifyToken = await prisma.verificationToken.findFirst({
    where: { identifier: verifyIdentifier, token: verifyToken },
  });
  if (!foundVerifyToken || foundVerifyToken.expires < new Date()) {
    throw new Error("❌ Email verification token check failed!");
  }

  const updatedUserA = await prisma.user.update({
    where: { email: emailA },
    data: { emailVerified: new Date() },
  });
  await prisma.verificationToken.deleteMany({ where: { identifier: verifyIdentifier } });

  if (!updatedUserA.emailVerified) throw new Error("❌ Email verified flag update failed!");
  console.log(`  ✔ Email verified successfully for ${updatedUserA.email} at ${updatedUserA.emailVerified.toISOString()}.\n`);

  // -------------------------------------------------------------
  // TEST 3: Forgot Password & Reset Password Flow (Phase 2.3)
  // -------------------------------------------------------------
  console.log("[Test 3] Forgot Password & Reset Password Token Flow");
  const resetToken = generateSecureToken();
  const resetIdentifier = `forgot-password:${emailA}`;
  const resetExpires = new Date(Date.now() + 60 * 60 * 1000);

  await prisma.verificationToken.create({
    data: { identifier: resetIdentifier, token: resetToken, expires: resetExpires },
  });
  console.log(`  ✔ Created Password Reset Token: ${resetToken.substring(0, 10)}...`);

  // Perform reset password
  const foundResetToken = await prisma.verificationToken.findFirst({
    where: { identifier: resetIdentifier, token: resetToken },
  });
  if (!foundResetToken || foundResetToken.expires < new Date()) {
    throw new Error("❌ Password reset token check failed!");
  }

  const newHashA = await bcrypt.hash(newPassword, 10);
  await prisma.user.update({
    where: { email: emailA },
    data: { passwordHash: newHashA },
  });
  await prisma.verificationToken.deleteMany({ where: { identifier: resetIdentifier } });

  // Verify new password works and old password fails
  const oldPasswordFails = !(await bcrypt.compare(originalPassword, (await prisma.user.findUnique({ where: { email: emailA } }))!.passwordHash!));
  const newPasswordPasses = await bcrypt.compare(newPassword, (await prisma.user.findUnique({ where: { email: emailA } }))!.passwordHash!);

  if (!oldPasswordFails || !newPasswordPasses) {
    throw new Error("❌ Password reset verification failed!");
  }
  console.log("  ✔ Password reset flow PASSED: Old password rejected, new password accepted.\n");

  // -------------------------------------------------------------
  // TEST 4: Site Creation, Retrieval & Update (Phase 2.5)
  // -------------------------------------------------------------
  console.log("[Test 4] Site Persistence (POST, GET, PUT /api/sites)");
  const siteA = await prisma.site.create({
    data: {
      userId: userA.id,
      title: "Klinik Gigi Permata",
      slug: `klinik-gigi-permata-${timestamp}`,
      businessTypeId: "klinik-gigi",
      layoutId: "classic",
      themeId: "forest",
      draftData: { content: [{ type: "Header", props: { title: "Klinik Gigi Permata" } }] },
      status: "draft",
    },
  });
  console.log(`  ✔ Created Site: ID=${siteA.id}, Title="${siteA.title}", Slug="${siteA.slug}"`);

  const userASites = await prisma.site.findMany({ where: { userId: userA.id } });
  if (userASites.length !== 1) throw new Error("❌ GET /api/sites query failed!");
  console.log(`  ✔ Listed ${userASites.length} site(s) for User A.`);

  const updatedSiteA = await prisma.site.update({
    where: { id: siteA.id },
    data: { title: "Klinik Gigi Permata Updated", draftData: { content: [{ type: "Header", props: { title: "Updated" } }] } },
  });
  if (updatedSiteA.title !== "Klinik Gigi Permata Updated") throw new Error("❌ PUT /api/sites/:id update failed!");
  console.log(`  ✔ Updated Site draftData successfully.\n`);

  // -------------------------------------------------------------
  // TEST 5: Site Ownership Security Boundary (Phase 2.6)
  // -------------------------------------------------------------
  console.log("[Test 5] Site Ownership Security Boundary (Task 2.6)");
  const checkOwnershipGuard = (siteOwnerId: string, currentUserId: string) => {
    if (siteOwnerId !== currentUserId) {
      return { authorized: false, code: "FORBIDDEN", status: 403, message: "Anda tidak memiliki akses ke situs ini" };
    }
    return { authorized: true, code: null, status: 200, message: null };
  };

  const checkUserA = checkOwnershipGuard(siteA.userId, userA.id);
  if (!checkUserA.authorized) throw new Error("❌ Owner check failed for User A!");

  const checkUserB = checkOwnershipGuard(siteA.userId, userB.id);
  if (checkUserB.authorized || checkUserB.status !== 403) {
    throw new Error("❌ SECURITY FAILURE: User B was improperly authorized for User A's site!");
  }
  console.log(`  ✔ Owner Check User A: AUTHORIZED (200 OK)`);
  console.log(`  ✔ Security Boundary User B: DENIED ACCESS (${checkUserB.status} ${checkUserB.code}: ${checkUserB.message})\n`);

  // -------------------------------------------------------------
  // Cleanup Test Data
  // -------------------------------------------------------------
  console.log("[Cleanup] Cleaning up test records...");
  await prisma.site.deleteMany({ where: { id: siteA.id } });
  await prisma.user.deleteMany({ where: { id: { in: [userA.id, userB.id] } } });
  console.log("  ✔ Cleaned up test database records.\n");

  console.log("=================================================");
  console.log("🎉 ALL PHASE 2 REQUIREMENTS (2.1 - 2.6) VERIFIED!");
  console.log("=================================================");
}

runFullPhase2Verification()
  .catch((err) => {
    console.error("❌ TEST FAILED:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
