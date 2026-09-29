const express = require("express");
const cors = require("cors");
const routes = require("./routes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/", routes.game);
app.use("/", routes.images);

// Express recognises error handlers by their four-argument signature.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT ?? 3000;

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`app listening on port ${PORT}!`);
});
