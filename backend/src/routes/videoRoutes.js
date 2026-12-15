const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    {
      id: 1,
      titulo: "Meu Primeiro Vídeo"
    },
    {
      id: 2,
      titulo: "Tutorial CloudStream"
    }
  ]);
});

module.exports = router;