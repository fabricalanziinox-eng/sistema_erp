const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

// IMPORTS
const gerarPDF = require(path.join(__dirname, "pdf.js"));
const enviarEmail = require(path.join(__dirname, "email.js"));

const app = express();

// MIDDLEWARES
app.use(cors());
app.use(bodyParser.json());

// DEBUG (pode deixar por enquanto)
console.log("DIR:", __dirname);
console.log("Arquivos:", require("fs").readdirSync(__dirname));

// LOGIN SIMPLES
app.post("/login", (req, res) => {
  res.json({ sucesso: true });
});

// PEDIDO
app.post("/pedido", async (req, res) => {
  try {
    const dados = req.body;

    const pdf = await gerarPDF(dados);
    await enviarEmail(dados, pdf);

    res.json({ sucesso: true });

  } catch (e) {
    console.log(e);
    res.status(500).json({ erro: true });
  }
});

// SERVIDOR
app.listen(3000, () => {
  console.log("Rodando na porta 3000 🚀");
});