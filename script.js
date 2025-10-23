function mostrarMapa() {
  window.open("https://maps.app.goo.gl/fur1KDvkfVG1QUte7", "_blank");
}

function activarConfeti() {
  const snapSound = document.getElementById("sonidoChasquido");
  snapSound.play();

  // Parpadeo tipo "desintegración"
  document.body.style.animation = "fadeSnap 1s";
  setTimeout(() => (document.body.style.animation = ""), 1000);

  for (let i = 0; i < 70; i++) {
    let confeti = document.createElement("div");
    confeti.classList.add("confeti");

    // Posición horizontal aleatoria
    confeti.style.left = Math.random() * window.innerWidth + "px";

    // Posición inicial vertical aleatoria (para que no todos salgan desde arriba)
    confeti.style.top = Math.random() * window.innerHeight / 2 + "px";

    // Color aleatorio
    confeti.style.backgroundColor = randomColor();

    // Tamaño aleatorio
    const size = Math.random() * 10 + 5;
    confeti.style.width = size + "px";
    confeti.style.height = size + "px";

    // Velocidad diferente para cada confeti
    const duracion = Math.random() * 2 + 2;
    confeti.style.animationDuration = duracion + "s";

    document.body.appendChild(confeti);

    setTimeout(() => confeti.remove(), duracion * 1000);
  }
}


function randomColor() {
  const colores = ["#e62429", "#fbb034", "#00a4e4", "#6a1b9a", "#76ff03"];
  return colores[Math.floor(Math.random() * colores.length)];
}

// Música épica
const musica = document.getElementById("musicaFondo");
const btnMusica = document.getElementById("btnMusica");
let reproduciendo = false;

btnMusica.addEventListener("click", () => {
  if (reproduciendo) {
    musica.pause();
    reproduciendo = false;
    btnMusica.textContent = "🔇"; // Mute
  } else {
    musica.play();
    reproduciendo = true;
    btnMusica.textContent = "🔊"; // Sonido
  }
});
