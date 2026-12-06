import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("B@laji#1985", 10);

  await prisma.admin.deleteMany({
    where: {
      email: {
        not: "Uzzilated",
      },
    },
  });

  await prisma.admin.upsert({
    where: { email: "Uzzilated" },
    update: {
      password: hashedPassword,
      name: "Uzzilated",
    },
    create: {
      email: "Uzzilated",
      password: hashedPassword,
      name: "Uzzilated",
    },
  });

  console.log("Admin credentials synced for username: Uzzilated");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
