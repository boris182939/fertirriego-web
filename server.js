const express = require("express");
const mqtt = require("mqtt");
const path = require("path");

const app = express();
const PORT = 3000;

// --- MQTT ---
const BROKER_URL = "mqtt://broker.hivemq.com"; // broker público de prueba
const TOPIC = "fertirriego/sensores";

const client = mqtt.connect(BROKER_URL);

let ultimoDato = { message: "Esperando datos del ESP32..." };

client.on("connect", () => {
  console.log("✅ Conectado al broker MQTT:", BROKER_URL);
  client.subscribe(TOPIC, (err) => {
    if (!err) console.log(`📡 Suscrito al tópico: ${TOPIC}`);
    else console.error("Error suscribiendo:", err);
  });
});

client.on("message", (topic, message) => {
  try {
    const payload = message.toString();
    console.log("📥 Mensaje recibido:", payload);
    ultimoDato = JSON.parse(payload);
  } catch (e) {
    ultimoDato = { message: message.toString() };
  }
});

// --- Express ---
app.use(express.static(path.join(__dirname, "public")));

// Endpoint para que el frontend consulte el último dato
app.get("/api/datos", (req, res) => {
  res.json(ultimoDato);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🌐 Servidor corriendo en http://localhost:${PORT}`);
});

