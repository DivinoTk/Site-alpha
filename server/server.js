import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// ⚙️ Configure aqui sua API PIX (ex: Gerencianet ou Mercado Pago)
const ACCESS_TOKEN = "SEU_ACCESS_TOKEN_MERCADOPAGO";

app.post("/gerar-pix", async (req, res) => {
  try {
    const { valor, email } = req.body;

    // Gera o Pix via API do Mercado Pago
    const response = await axios.post(
      "https://api.mercadopago.com/v1/payments",
      {
        transaction_amount: parseFloat(valor),
        description: "Contribuição Rede da Prosperidade",
        payment_method_id: "pix",
        payer: { email },
      },
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
      }
    );

    res.json({
      qr_code: response.data.point_of_interaction.transaction_data.qr_code_base64,
      qr_code_text: response.data.point_of_interaction.transaction_data.qr_code,
      id_pagamento: response.data.id,
    });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ erro: "Falha ao gerar Pix" });
  }
});

// 🔔 Webhook que o Mercado Pago chama quando o pagamento é confirmado
app.post("/notificacao", (req, res) => {
  console.log("Pagamento confirmado:", req.body);
  res.sendStatus(200);
});

app.listen(3001, () => console.log("Servidor rodando em http://localhost:3001"));
