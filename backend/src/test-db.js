const pool = require("./db");

async function testarConexao() {
  try {
    const resultado = await pool.query("SELECT NOW()");

    console.log("✅ Banco conectado!");
    console.log(resultado.rows[0]);

  } catch (erro) {
    console.error("❌ Erro:", erro.message);
  } finally {
    await pool.end();
  }
}

testarConexao();