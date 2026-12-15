const express = require("express");
const bcrypt = require("bcrypt");
const pool = require("../db");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const resultado = await pool.query(
      `
      SELECT
        id,
        nome,
        email,
        criado_em
      FROM users
      ORDER BY id
      `
    );

    res.json(resultado.rows);

  } catch (erro) {
    res.status(500).json({
      erro: erro.message
    });
  }
});

router.get("/teste", async (req, res) => {
  try {
    const senhaHash = await bcrypt.hash("123456", 10);

    const resultado = await pool.query(
      `
      INSERT INTO users (nome, email, senha)
      VALUES ($1, $2, $3)
      RETURNING id, nome, email
      `,
      [
        "Maris",
        "maris@cloudstream.com",
        senhaHash
      ]
    );

    res.json(resultado.rows[0]);

  } catch (erro) {
    res.status(500).json({
      erro: erro.message
    });
  }
});

module.exports = router;