// Ganti dengan API key ThingSpeak kamu
const WRITE_API_KEY = "L5LZWLCF1AGXDZ8W";
const CHANNEL_ID = "3088141";

// Update relay (field sesuai nomor relay)
async function updateRelay(relay, state) {
  const url = `https://api.thingspeak.com/update?api_key=${WRITE_API_KEY}&field${relay}=${state}`;
  try {
    document.getElementById("status").innerText = `Mengirim data ke Relay ${relay}...`;
    const response = await fetch(url);
    const result = await response.text();
    if (result === "0") {
      document.getElementById("status").innerText = "Gagal update (mungkin terlalu cepat, tunggu 15 detik)";
    } else {
      document.getElementById("status").innerText = `Relay ${relay} berhasil diubah ke ${state === 1 ? "ON" : "OFF"}`;
    }
  } catch (error) {
    document.getElementById("status").innerText = `Error: ${error}`;
  }
}
