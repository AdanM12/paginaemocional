import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";
import { DynamoDBClient, PutItemCommand } from "@aws-sdk/client-dynamodb";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const OPENAI_KEY = process.env.OPENAI_API_KEY;
const DYNAMO_TABLE = process.env.MESSAGES_TABLE;
const REGION = process.env.AWS_REGION || "us-east-2";

const dynamo = new DynamoDBClient({ region: REGION });

const inappropriateKeywords = [
  "puta", "puto", "mierda", "chingar", "pendejo", "pendeja", "cabrón", "cabrona",
  "zorra", "maldito", "maldita", "asco", "perra", "imbécil", "estúpido", "estúpida",
  "grosero", "sucio", "insulto", "maldecir", "ofensivo", "discriminatorio",
  "racista", "sexista", "homofóbico", "acosador", "acosadora", "agresión", "violencia"
];

const isInappropriateMessage = (msg) =>
  inappropriateKeywords.some((word) => msg.toLowerCase().includes(word));

const isValidEmail = (email) => {
  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
};

async function saveMessageToDynamo({ correo, mensaje, respuesta }) {
  const item = {
    Id: { N: Date.now().toString() },
    Correo: { S: correo },
    Contenido: { S: mensaje },
    Respuesta: { S: respuesta },
    Enviado_en: { S: new Date().toISOString() }
  };

  await dynamo.send(
    new PutItemCommand({
      TableName: DYNAMO_TABLE,
      Item: item
    })
  );
}

let contexto = [];

app.post("/api/chat", async (req, res) => {
  try {
    const { mensaje, correo } = req.body;

    // Nuevo comportamiento: si NO hay correo, NO valida y NO guarda
    let guardarEnDB = true;

    if (!correo || correo.trim() === "") {
      guardarEnDB = false; // sin correo = sin guardar
    } else if (!isValidEmail(correo)) {
      return res.json({ respuesta: "El correo no tiene un formato válido." });
    }

    if (isInappropriateMessage(mensaje)) {
      return res.json({ respuesta: "Tu mensaje contiene lenguaje inapropiado 😔" });
    }

    contexto.push({ role: "user", content: mensaje });

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content:
              "Actúa como un humano real, cálido y cercano, como un psicólogo empático. Solo puedes hablar de emociones, sentimientos, estados mentales, bienestar o temas personales del usuario. Si el usuario pregunta algo que no tiene relación con emociones, sentimientos, salud mental o experiencias personales, responde exactamente: 'Lo siento, solo puedo ayudarte con temas emocionales. ¿Cómo te sientes hoy?'. Si usa groserías o insultos, responde con el mismo mensaje. No intentes finalizar la conversación jamás; sigue el hilo, valida emociones y mantente conversando como un humano."
          },
          ...contexto,
          { role: "user", content: mensaje },
        ],
        max_tokens: 120,
        temperature: 1,
      }),
    });

    const data = await response.json();

    if (data.error) {
      console.error("⚠ Error en OpenAI:", data.error);
      return res.status(500).json({
        respuesta: "Lo siento 😔, hubo un error al procesar tu mensaje.",
      });
    }

    let respuestaIA = data.choices?.[0]?.message?.content?.trim();

    if (mensaje.toLowerCase().includes("se murió mi perro")) {
      respuestaIA = "Lamento mucho escuchar eso. La pérdida de un amigo como tu perro es un golpe muy duro. Si quieres hablar más sobre lo que estás sintiendo, estoy aquí para escucharte. Es normal sentirse devastado, tómate tu tiempo para procesarlo.";
    }

    if (!respuestaIA || respuestaIA.length < 30) {
      respuestaIA = "¿Te gustaría contarme más sobre lo que estás sintiendo? Estoy aquí para ayudarte.";
    }

    const respuestaFinal =
      respuestaIA || "Lo siento 😔, no entendí bien. ¿Te gustaría contarme un poco más?";

    contexto.push({ role: "assistant", content: respuestaFinal });

   
    if (guardarEnDB) {
      await saveMessageToDynamo({
        correo,
        mensaje,
        respuesta: respuestaFinal
      });
    }

    res.json({ respuesta: respuestaFinal });
  } catch (error) {
    console.error("🔥 Error en el servidor:", error);
    res.status(500).json({ respuesta: "Error interno del servidor 😔" });
  }
});

app.listen(5000, () => {
  console.log("🚀 Servidor corriendo en http://localhost:5000");
});