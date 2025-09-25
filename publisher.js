const mqtt = require("mqtt");

const BROKER_URL = "mqtt://broker.hivemq.com";
const TOPIC = "fertirriego/sensores";

const client = mqtt.connect(BROKER_URL);

client.on("connect", () => {
  console.log("✅ Conectado al broker MQTT. Publicando datos cada 2 segundos...");

  setInterval(() => {
    const msg = {
      temp: (20 + Math.random() * 10).toFixed(1), // temperatura entre 20 y 30°C
      hum: (40 + Math.random() * 30).toFixed(1),   // humedad entre 40 y 70%
      peso_g: (1000 + Math.random() * 200).toFixed(0), // peso entre 1000 y 1200g
      timestamp: new Date().toISOString()
    };

    client.publish(TOPIC, JSON.stringify(msg), {}, (err) => {
      if (err) console.error("❌ Error publicando:", err);
      else console.log("📤 Publicado:", msg);
    });
  }, 2000); // cada 2 segundos
});


