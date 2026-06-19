const bcrypt = require("bcryptjs");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("Welcome123!", 10);

  const user = await prisma.user.upsert({
    where: {
      email: "emmanuelkelly29@gmail.com",
    },
    update: {
      name: "Emmanuel Kelikume",
      username: "emmanuelkelly",
      password: hashedPassword,
      phone: "08031114594",
      nin: "39471826354",
      role: "SUPER_ADMIN",
      isVerified: true,
      isActive: true,
    },
    create: {
      name: "Emmanuel Kelikume",
      email: "emmanuelkelly29@gmail.com",
      username: "emmanuelkelly",
      password: hashedPassword,
      phone: "08031114594",
      nin: "39471826354",
      role: "SUPER_ADMIN",
      isVerified: true,
      isActive: true,
    },
  });

  console.log(`Seeded admin user: ${user.email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });