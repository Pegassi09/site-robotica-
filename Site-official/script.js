
function mostrarSecao(secao) {
    // esconde todas
    document.querySelectorAll('.secao').forEach(s => s.classList.remove('active'));
    // mostra só a clicada
    const ativa = document.getElementById(secao);
    if (ativa) ativa.classList.add('active');
}


const colors = ["#070B26", "#011140", "#2291F2"];

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scrollPercent = scrollTop / docHeight;

  // calcular em qual faixa do gradiente estamos
  const index = Math.min(
    Math.floor(scrollPercent * (colors.length - 1)),
    colors.length - 2
  );

  const startColor = colors[index];
  const endColor = colors[index + 1];

  document.body.style.setProperty("--start-color", startColor);
  document.body.style.setProperty("--end-color", endColor);
});

// iniciar com o primeiro gradiente
document.body.style.setProperty("--start-color", colors[0]);
document.body.style.setProperty("--end-color", colors[1]);