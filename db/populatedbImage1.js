const { PrismaPg } = require("@prisma/adapter-pg");
const { PrismaClient } = require("../generated/prisma/client.js");
require("dotenv/config");

const connectionString = process.env.DATABASE_URL;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.character.createMany({
    data: [
        {
            imageId: 1,
            name: "Evil Patrick",
            xPosition: 0.7655,
            yPosition: 0.6514,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785439965/evil-patrick_pnkwz1.jpg"
        }, 
        {
            imageId: 1,
            name: "Ugandan Knuckles",
            xPosition: 0.4009,
            yPosition: 0.4723,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785439992/ugandan-knuckles_wm7h88.png"
        },
        {
            imageId: 1,
            name: "Ferb",
            xPosition: 0.5991,
            yPosition: 0.1002,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785440105/Ferb_Fletcher_u8ti4d.webp"
        }, 
        {
            imageId: 1, 
            name: "Kool-Aid Man",
            xPosition: 0.8486,
            yPosition: 0.0490,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785440091/koolaid-man_dxxylk.jpg"
        },
        {
            imageId: 1,
            name: "Handsome Squidward",
            xPosition: 0.3113,
            yPosition: 0.7281,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785440120/handsome-squidward_zu1mux.jpg"
        },
        {
            imageId: 1,
            name: "Red",
            xPosition: 0.3955,
            yPosition: 0.0267,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785440132/red-angry-birds_zdb027.jpg",
        },
        {
            imageId: 1, 
            name: "Big Chungus",
            xPosition: 0.6802,
            yPosition: 0.8731,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785440269/big-chungus_if7fl7.jpg"
        },
        {
            imageId: 1, 
            name: "Waldo",
            xPosition: 0.2239,
            yPosition: 0.6258,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785440149/wally-wheres-waldo_bxa2c4.jpg"
        },
        {
            imageId: 1,
            name: "This is fine",
            xPosition: 0.4136,
            yPosition: 0.6823,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785440160/this-is-fine-dog_hq6fsj.webp"
        },
        {
            imageId: 1, 
            name: "Finn",
            xPosition: 0.1386, 
            yPosition: 0.5512,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785440174/finn-adventure-time_jxen4g.jpg"
        }
    ], 
  });
  console.log("Characters seeded");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());