const { PrismaPg } = require("@prisma/adapter-pg");
const { PrismaClient } = require("../generated/prisma/client.js");
const { image } = require("./prisma.js");
require("dotenv/config");

const connectionString = process.env.DATABASE_URL;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.character.createMany({
    data: [
        {
            imageId: 2,
            name: "UFO",
            xPosition: 0.9200, 
            yPosition: 0.2260,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785698810/ufo_rwyxni.png"
        },
        {
            imageId: 2, 
            name: "Stone Head",
            xPosition: 0.0432, 
            yPosition: 0.5742,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785698838/stone-head_qx6l2i.png"
        },
        {
            imageId: 2,
            name: "Hotdog Man",
            xPosition: 0.7663, 
            yPosition: 0.2227,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785698913/hotdog-man_nupr8e.png"
        },
        {
            imageId: 2,
            name:  "The Reading Penguin",
            xPosition: 0.2200, 
            yPosition: 0.9404,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785698963/penguin_r6fadv.png"
        },
        {
            imageId: 2,
            name: "T",
            xPosition: 0.2737, 
            yPosition: 0.8250,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785699162/christmas-T_nzqmg4.png"
        },
        {
            imageId: 2,
            name: "N",
            xPosition: 0.1168, 
            yPosition: 0.3234,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785699834/christmas-N_huscaa.png"
        },
        {
            imageId: 2,
            name: "I",
            xPosition: 0.4926, 
            yPosition: 0.3894,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785699821/christmas-I_i4i8vz.png"
        }, 
        {
            imageId: 2,
            name: "S",
            xPosition: 0.5253, 
            yPosition: 0.7375,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785699809/christmas-S_qdklk1.png"
        },
        {
            imageId: 2,
            name: "E",
            xPosition: 0.6779, 
            yPosition: 0.3877,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785699794/christmas-E_djrcoj.png"
        },
        {
            imageId: 2,
            name: "L",
            xPosition: 0.9558, 
            yPosition: 0.5659,
            avatar: "https://res.cloudinary.com/zrc0epiv/image/upload/v1785699782/christmas-L_jxuk0e.png"
        },
    ], 
  });
  console.log("Characters seeded");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());