const container = document.getElementById("cake-rain");

function createCake() {
    const cake = document.createElement("img");

    cake.src = "bolo.webp";
    cake.classList.add("cake");

    cake.style.left = Math.random() * 100 + "vw";

    const duration = Math.random() * 4 + 4;

    cake.style.animationDuration = duration + "s";

    cake.style.width = Math.random() * 35 + 45 + "px";

    container.appendChild(cake);

    setTimeout(() => {
        cake.remove();
    }, duration * 1000);
}

setInterval(createCake, 300);