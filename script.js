const mensajes = [
    "Eres lo más bonito que me pudo pasar ✨",
    "Eres el amor de mi vida",
    "Eres mi TOOOODOOO",
    "Estoy muy enamorada de ti 😻",
    "Gracias por estar conmigo",
    "Gracias por amarme a pesar de todo",
    "Te juro que nunca te voy a dejar solo, nunca te voy a fallar",
    "Te amo mucho mucho mucho mucho mucho mi amorcito",
    "Eres el mejor novio del mundo",
    "Te amo infinitamente mi corazoncito lindo",
    "Te amo hoy, mañana y siempre 🌄",
    "Cada día te amo mashhhh",
    "Gracias por todo mi niño precioso, me encantas 💗✨"
];

let indice = 0;

function siguiente() {
    document.getElementById("musica").play();

    const mensaje =
    document.getElementById("mensaje");
    mensaje.textContent = mensajes[indice];
    mensaje.classList.remove("fade");
    void mensaje.offsetHeight;
    mensaje.classList.add("fade");
    indice++;

    if (indice === mensajes.length) {
        mostrarCarta();
    }
}

const corazones = ["💗", "🤍", "✨", "💕", "💘"];

setInterval(() => {
    const corazon =
    document.createElement("div");
    corazon.className = "corazon";
    corazon.textContent = corazones[Math.floor(Math.random() * corazones.length)];
    corazon.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 14000);
}, 900);

const brillos = ["⭐", "💫", "🌟"];

setInterval(() => {
    const brillo = document.createElement("div");
    brillo.className = "brillo";
    brillo.textContent = brillos[Math.floor(Math.random() * brillos.length)];
    const lado = Math.random() < 0.5 ? Math.random() * 10 : 90 + Math.random() * 10;
    brillo.style.left = lado + "vw";
    brillo.style.bottom = "-20px";
    document.body.appendChild(brillo);
    setTimeout(() => {
        brillo.remove();
    }, 10000);
}, 2000);

function mostrarSorpresa() {
    document.getElementById("sorpresa").style.display = "block";
}

const textoCarta = `
Desde que llegaste a mi vida, todo se siente más bonito amor... Gracias por tu paciencia, por tu amor, por quedarte incluso cuando todo eran peleas. Lo único que sé, es que quiero pasar contigo toda mi vida, quiero que podamos formar una familia, tener hijos... Que seamos felices y crezcamos juntos, que mejoremos, pero siempre juntos, mi vida. Yo te escojo hoy y siempre, te seguiré escogiendo a ti todos los días que me queden por vivir.`;
let letra = 0;
function mostrarCarta() {
    const boton = document.getElementById("boton");
    boton.classList.add("desaparecer");
    setTimeout(() => {
        boton.style.display = "none";
    }, 1400);
    const contenedor = document.getElementById("cartaContainer");
    const carta = document.getElementById("cartaTexto");
    contenedor.style.display = "block";
    carta.textContent = "";
    letra = 0;
    escribirCarta();
}
function escribirCarta() {
    const carta = document.getElementById("cartaTexto");
    if (letra < textoCarta.length) {
        carta.textContent += textoCarta.charAt(letra);
        letra++;
        setTimeout(escribirCarta, 45);
    }
}