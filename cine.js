(() => {
  const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cine = document.querySelector(".cine");
  const video = document.getElementById("hero-video");
  if (!cine || !video) return;

  const momentos = [...cine.querySelectorAll(".momento")];
  const barra = document.getElementById("hero-video-bar");
  const btn = document.getElementById("hero-video-toggle");
  const icon = document.getElementById("hero-video-icon");
  const label = document.getElementById("hero-video-label");

  let ladoAtual = "";

  const atualizarMomentos = (p) => {
    let lado = "limpo";
    for (const m of momentos) {
      const de = parseFloat(m.dataset.de || 0);
      const ate = parseFloat(m.dataset.ate || 1);
      const ativo = p >= de && p < ate;
      m.classList.toggle("ativo", ativo);
      if (ativo) lado = m.dataset.lado || "esquerda";
    }
    if (lado !== ladoAtual) {
      cine.dataset.lado = lado;
      ladoAtual = lado;
    }
    if (barra) {
      barra.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
    }
  };

  const atualizarBotao = () => {
    if (!btn) return;
    const pausado = video.paused;
    if (icon) icon.textContent = pausado ? "play_arrow" : "pause";
    if (label) label.textContent = pausado ? "Assistir" : "Pausar";
    btn.setAttribute("aria-label", pausado ? "Assistir vídeo de abertura" : "Pausar vídeo de abertura");
  };

  if (btn) {
    btn.addEventListener("click", () => {
      if (video.paused) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
      atualizarBotao();
    });
  }

  video.addEventListener("play", atualizarBotao);
  video.addEventListener("pause", atualizarBotao);

  const loop = () => {
    if (video.duration && Number.isFinite(video.duration)) {
      atualizarMomentos(video.currentTime / video.duration);
    }
    requestAnimationFrame(loop);
  };

  if (reduzir) {
    video.pause();
    atualizarMomentos(0);
    atualizarBotao();
  } else {
    video.muted = true;
    video.play().catch(() => {});
    atualizarMomentos(0);
    atualizarBotao();
    requestAnimationFrame(loop);
  }
})();
