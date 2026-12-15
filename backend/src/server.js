const express = require("express");

const app = express();

const videoRoutes = require("./routes/videoRoutes");
const userRoutes = require("./routes/userRoutes");

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "online",
    projeto: "CloudStream"
  });
});

app.use("/api/videos", videoRoutes);
app.use("/api/users", userRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});