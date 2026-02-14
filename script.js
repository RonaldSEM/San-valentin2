let tamañoSi = 18;
let corazonesInterval = null;

const btnSi = document.getElementById("btnSi");
const btnNo = document.getElementById("btnNo");
const imagen = document.getElementById("imagen");
const texto = document.getElementById("texto");


btnNo.addEventListener("click", () => {
    tamañoSi += 10;
    btnSi.style.fontSize = tamañoSi + "px";
    imagen.src = "Minion2.gif";

    if (!corazonesInterval) {
        corazonesInterval = setInterval(generarCorazon, 300);
    }

    if (tamañoSi >= 60) {
        btnNo.style.display = "none";
    }
    
});


btnNo.addEventListener("mouseover", () => {
    const ancho = window.innerWidth - btnNo.offsetWidth;
    const alto = window.innerHeight - btnNo.offsetHeight;

    btnNo.style.position = "absolute";
    btnNo.style.left = Math.random() * ancho + "px";
    btnNo.style.top = Math.random() * alto + "px";
});


btnSi.addEventListener("click", () => {
    imagen.src = "Corazon.gif";
    texto.innerText = "YAYYYY!!! 💖🥰";

    btnSi.style.display = "none";
    btnNo.style.display = "none";

    if (!corazonesInterval) {
        corazonesInterval = setInterval(generarCorazon, 200);
    }
    texto.classList.add("celebrar");
});


function generarCorazon() {
    const corazon = document.createElement("div");
    corazon.className = "corazon";
    corazon.innerText = "❤️";

    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.fontSize = (Math.random() * 20 + 20) + "px";

    document.body.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 4000);
}
