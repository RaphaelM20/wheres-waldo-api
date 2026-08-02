const { PrismaPg } = require("@prisma/adapter-pg");
const { PrismaClient } = require("../generated/prisma/client.js");
require("dotenv/config");

const connectionString = process.env.DATABASE_URL;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.image.createMany({
    data: [
      {
        url: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785282918/meme-supreme_dpwplv.jpg",
        difficulty: "EASY",
        name: "Meme Supreme"
      },
      {
        url: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785282219/winter-wonderland_rgzfjg.webp",
        difficulty: "MEDIUM",
        name: "Winter Wonderland"
      },
      {
        url: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785282197/robot-city_p4au0i.jpg",
        difficulty: "HARD",
        name: "Robot City"
      },
    ],
  });

  console.log("Images seeded!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
