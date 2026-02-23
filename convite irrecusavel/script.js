const botaoNao = document.getElementById("nao");
const botaoSim = document.getElementById("sim");
const musica = document.getElementById("musica");


botaoNao.addEventListener("mouseenter", () => {

    botaoNao.style.position = "fixed";

    const largura = window.innerWidth - botaoNao.offsetWidth;
    const altura = window.innerHeight - botaoNao.offsetHeight;

    const novaX = Math.random() * largura;
    const novaY = Math.random() * altura;

    botaoNao.style.left = novaX + "px";
    botaoNao.style.top = novaY + "px";
});
botaoSim.addEventListener("click", () => {
    alert("Boa escolha 😎🍿");
});

document.addEventListener("click", () => {
    musica.play();
}, { once: true });