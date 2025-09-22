import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import crypto from "crypto";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// Rota para criptografar dados
app.post("/encrypt", (req, res) => {
  const { data } = req.body;
  if (!data) {
    return res.status(400).json({ error: "Nenhum dado fornecido" });
  }
  const encrypted = crypto.createHash("sha256").update(data).digest("hex");
  res.json({ encrypted });
});

app.listen(PORT, () => {
  console.log(`API rodando na porta ${PORT}`);
});
