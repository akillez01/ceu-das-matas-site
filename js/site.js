/* Céu das Matas · o próximo trabalho e o movimento da página.
   Sem este script a página continua inteira: o calendário completo fica visível. */
(function () {
  "use strict";

  /* ---------- o próximo trabalho ---------- */
  var DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  var MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
    "agosto", "setembro", "outubro", "novembro", "dezembro"];

  function hojeEmManaus() {
    // ?hoje=AAAA-MM-DD permite conferir o calendário em outra data
    var teste = new URLSearchParams(location.search).get("hoje");
    if (teste && /^\d{4}-\d{2}-\d{2}$/.test(teste)) return teste;
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Manaus", year: "numeric", month: "2-digit", day: "2-digit"
    }).format(new Date());
  }

  function emDias(de, ate) {
    var a = de.split("-").map(Number), b = ate.split("-").map(Number);
    return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 86400000);
  }

  function falta(n) {
    if (n === 0) return "É hoje.";
    if (n === 1) return "É amanhã.";
    return "Faltam " + n + " dias.";
  }

  function marcarCalendario() {
    var itens = document.querySelectorAll(".cartaz__item");
    if (!itens.length) return;
    var hoje = hojeEmManaus();
    var proximo = null;

    itens.forEach(function (li) {
      var data = li.getAttribute("data-data");
      if (data < hoje) {
        li.classList.add("e-passado");
      } else if (!proximo) {
        proximo = li;
        li.classList.add("e-proximo");
      }
    });

    var aviso = document.getElementById("proximo");
    var botao = document.getElementById("botao-proximo");

    if (!proximo) {
      aviso.textContent = "Os trabalhos de dezembro já passaram. O calendário de janeiro sai no Instagram da casa.";
      botao.textContent = "Calendário no Instagram";
      botao.href = "https://www.instagram.com/ceudasmatas/";
      return;
    }

    var d = proximo.getAttribute("data-data").split("-").map(Number);
    var quando = new Date(Date.UTC(d[0], d[1] - 1, d[2]));
    var dia = DIAS[quando.getUTCDay()];
    var hora = proximo.getAttribute("data-hora");
    var farda = proximo.getAttribute("data-farda");
    var hinario = proximo.getAttribute("data-hinario");
    var nome = proximo.getAttribute("data-nome");
    var n = emDias(hoje, proximo.getAttribute("data-data"));

    var frase = "O próximo é " + nome + ", " + dia + ", " + d[2] + " de " + MESES[d[1] - 1] +
      (hora ? ", às " + hora : "") +
      (hinario.indexOf(" e ") > -1 ? ", com os hinários " : ", com o hinário ") + hinario +
      (farda ? ", de " + farda : "") + ". ";

    aviso.textContent = "";
    aviso.appendChild(document.createTextNode(frase));
    var forte = document.createElement("strong");
    forte.textContent = falta(n);
    aviso.appendChild(forte);

    botao.textContent = "Próximo trabalho: " + dia + ", " + d[2];
  }

  /* ---------- movimento ---------- */
  function animar() {
    if (!window.gsap) return;
    var gsap = window.gsap;
    var calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calmo) return;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    // o nome sobe de trás da própria linha, nas duas camadas ao mesmo tempo
    var tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    var linhas = document.querySelectorAll(".hero__nome .linha__dentro");
    tl.from(linhas[0], { yPercent: 110, duration: 0.9 })
      .from(linhas[1], { yPercent: 110, duration: 0.9 }, 0.11)
      .from([".hero__frase", ".barra"], { y: 16, autoAlpha: 0, duration: 0.6, ease: "power2.out" }, 0.55);

    if (!window.ScrollTrigger) return;

    // cada seção: título, depois texto, depois o resto
    document.querySelectorAll("main section").forEach(function (secao) {
      var partes = secao.querySelectorAll("[data-sobe]");
      if (partes.length) {
        gsap.from(partes, {
          y: 24, autoAlpha: 0, duration: 0.7, ease: "power3.out", stagger: 0.08,
          scrollTrigger: { trigger: secao, start: "top 80%", once: true }
        });
      }
    });

    gsap.from(".cartaz__item", {
      y: 32, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.09,
      scrollTrigger: { trigger: ".cartaz", start: "top 85%", once: true }
    });

    gsap.from(".ladrilho", {
      y: 28, autoAlpha: 0, duration: 0.7, ease: "power3.out",
      stagger: { each: 0.06, grid: "auto", from: "start" },
      scrollTrigger: { trigger: ".mural", start: "top 80%", once: true }
    });

    // o rio: a foto se aproxima devagar enquanto a página passa
    gsap.fromTo(".rio__foto", { scale: 1.18, yPercent: -4 }, {
      scale: 1, yPercent: 4, ease: "none",
      scrollTrigger: { trigger: ".rio", start: "top bottom", end: "bottom top", scrub: true }
    });

    gsap.from(".rodape__nome", {
      yPercent: 40, autoAlpha: 0, duration: 1, ease: "expo.out",
      scrollTrigger: { trigger: ".rodape", start: "top 85%", once: true }
    });
  }

  function iniciar() {
    marcarCalendario();
    animar();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
