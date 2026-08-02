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
        imageId: 3,
        name: "Goku",
        xPosition: 0.6524,
        yPosition: 0.6393,
        avatar:
          "https://res.cloudinary.com/zrc0epiv/image/upload/v1785702030/goku_cdgmke.png",
      },
      {
        imageId: 3,
        name: "Mike Wazowski",
        xPosition: 0.646,
        yPosition: 0.6187,
        avatar:
          "https://res.cloudinary.com/zrc0epiv/image/upload/v1785702013/mike-wazowski_vvjcsc.jpg",
      },
      {
        imageId: 3,
        name: "Chainsaw Man",
        xPosition: 0.6824,
        yPosition: 0.6446,
        avatar:
          "https://res.cloudinary.com/zrc0epiv/image/upload/v1785701999/chainsaw-man_ow07mv.png",
      },
      {
        imageId: 3,
        name: "Meliodas",
        xPosition: 0.553,
        yPosition: 0.5957,
        avatar:
          "https://res.cloudinary.com/zrc0epiv/image/upload/v1785701985/meliodas_dvyvo2.webp",
      },
      {
        imageId: 3,
        name: "Mojo Jojo",
        xPosition: 0.2353,
        yPosition: 0.4544,
        avatar:
          "https://res.cloudinary.com/zrc0epiv/image/upload/v1785701949/mojo-jojo_oh191t.png",
      },
      {
        imageId: 3,
        name: "Leonardo",
        xPosition: 0.6107,
        yPosition: 0.4132,
        avatar:
          "https://res.cloudinary.com/zrc0epiv/image/upload/v1785701934/leonardo_ohppyn.png",
      },
      {
        imageId: 3,
        name: "Calcifer",
        xPosition: 0.3615,
        yPosition: 0.7729,
        avatar:
          "https://res.cloudinary.com/zrc0epiv/image/upload/v1785701913/calcifer_f7hxnv.jpg",
      },
      {
        imageId: 3,
        name: "Megan",
        xPosition: 0.1872,
        yPosition: 0.2177,
        avatar:
          "https://res.cloudinary.com/zrc0epiv/image/upload/v1785701899/megan_fp2rra.png",
      },
      {
        imageId: 3,
        name: "Inky",
        xPosition: 0.2759,
        yPosition: 0.5912,
        avatar:
          "https://res.cloudinary.com/zrc0epiv/image/upload/v1785701855/inky_v807ry.webp",
      },
      {
        imageId: 3,
        name: "Ghostface",
        xPosition: 0.5209,
        yPosition: 0.5071,
        avatar:
          "https://res.cloudinary.com/zrc0epiv/image/upload/v1785701837/ghostface_ijt5ws.png",
      },
    ],
  });
  console.log("Characters seeded");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
