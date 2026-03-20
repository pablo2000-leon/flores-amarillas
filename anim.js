// Letras opcionales; se deja vacío para evitar errores si no agregas frases sincronizadas.
const lyricsData = [];

const audio = document.querySelector("audio");
const lyrics = document.querySelector("#lyrics");

function updateLyrics() {
  if (!audio || !lyrics || !Array.isArray(lyricsData) || lyricsData.length === 0) {
    if (lyrics) lyrics.innerHTML = "";
    return;
  }

  const time = Math.floor(audio.currentTime);
  const currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 1
  );

  if (currentLine) {
    const fadeInDuration = 0.1;
    const opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

function ocultarTitulo() {
  const titulo = document.querySelector(".titulo");
  if (!titulo) return;
  titulo.style.animation = "fadeOut 3s ease-in-out forwards";
  setTimeout(() => {
    titulo.style.display = "none";
  }, 3000);
}

setTimeout(ocultarTitulo, 216000);
