/* Céu das Matas · o próximo trabalho e o movimento da página.
   Sem este script a página continua inteira: o calendário completo fica visível. */
(function () {
  "use strict";

  var DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  var MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
    "agosto", "setembro", "outubro", "novembro", "dezembro"];
  var calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- o próximo trabalho ---------- */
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

  function texto(el, sel) {
    var n = el.querySelector(sel);
    return n ? n.textContent.trim() : "";
  }

  function marcarCalendario() {
    var itens = document.querySelectorAll(".trabalho");
    if (!itens.length) return null;
    var hoje = hojeEmManaus();
    var proximo = null;

    itens.forEach(function (li) {
      var data = li.getAttribute("data-data");
      if (data < hoje) li.classList.add("e-passado");
      else if (!proximo) { proximo = li; li.classList.add("e-proximo"); }
    });

    var aviso = document.getElementById("proximo");
    var botoes = document.querySelectorAll("[data-botao-proximo]");

    if (!proximo) {
      aviso.textContent = "Os trabalhos deste calendário já passaram. O próximo calendário sai no Instagram da casa.";
      botoes.forEach(function (b) { b.textContent = "Calendário no Instagram"; b.href = "https://www.instagram.com/ceudasmatas/"; });
      return null;
    }

    var data = proximo.getAttribute("data-data");
    var d = data.split("-").map(Number);
    var dia = DIAS[new Date(Date.UTC(d[0], d[1] - 1, d[2])).getUTCDay()];
    var meta = proximo.querySelectorAll(".trabalho__meta span");
    var farda = meta[0] ? meta[0].textContent.trim().toLowerCase() : "";
    var hora = meta[1] ? meta[1].textContent.trim() : "";
    var hinario = texto(proximo, ".trabalho__hinario");
    var n = emDias(hoje, data);

    // marca o cartão com uma palavra, para quem não vê a cor
    var selo = document.createElement("span");
    selo.className = "proximo";
    selo.textContent = n === 0 ? "hoje" : "próximo";
    proximo.querySelector(".trabalho__meta").appendChild(selo);

    var frase = "O próximo é " + texto(proximo, "h4") + ", " + dia + ", " + d[2] + " de " + MESES[d[1] - 1] +
      (hora ? ", às " + hora : "") +
      (hinario ? (hinario.indexOf(" e ") > -1 ? ", com os hinários " : ", com o hinário ") + hinario : "") +
      (farda ? ", de " + farda : "") + ".";
    aviso.textContent = frase;

    botoes.forEach(function (b) { b.textContent = "Próximo trabalho: " + dia + ", " + d[2]; });

    var contagem = document.querySelector("[data-contagem]");
    if (contagem) {
      contagem.hidden = false;
      contagem.querySelector("[data-numero]").textContent = String(n);
      contagem.querySelector("[data-contagem-texto]").textContent =
        n === 0 ? "o trabalho é hoje" : n === 1 ? "dia para o próximo trabalho" : "dias para o próximo trabalho";
    }
    return n;
  }

  /* ---------- barra fixa: depois do topo; some ao descer, volta ao subir ---------- */
  function barraFixa() {
    var barra = document.querySelector("[data-fixa]");
    var topo = document.getElementById("topo");
    if (!barra || !topo) return;
    var ultimo = window.scrollY, fila = false;
    var dentro = false;
    function ver() {
      fila = false;
      var y = window.scrollY;
      var passou = y > topo.offsetTop + topo.offsetHeight - window.innerHeight * 0.5;
      if (!passou) barra.classList.remove("is-on");
      else if (!dentro || y < ultimo - 6) barra.classList.add("is-on");
      else if (y > ultimo + 6) barra.classList.remove("is-on");
      dentro = passou;
      ultimo = y;
    }
    window.addEventListener("scroll", function () { if (!fila) { fila = true; requestAnimationFrame(ver); } }, { passive: true });
    barra.addEventListener("focusin", function () { barra.classList.add("is-on"); });
  }

  /* ---------- a vida da casa: o trilho anda para o lado com a rolagem (telas largas) ---------- */
  function trilhoLateral() {
    var raiz = document.querySelector("[data-lateral]");
    if (!raiz) return;
    var trilho = raiz.querySelector(".vida__trilho");
    var largo = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    var dx = 0, fila = false;
    function por() {
      fila = false;
      if (!raiz.classList.contains("is-pinned")) return;
      var p = Math.min(1, Math.max(0, -raiz.getBoundingClientRect().top / dx));
      trilho.style.transform = "translate3d(" + (-p * dx).toFixed(1) + "px,0,0)";
    }
    function medir() {
      raiz.classList.add("is-pinned");
      trilho.style.transform = "";
      dx = trilho.scrollWidth - trilho.clientWidth;
      var prender = largo.matches && dx > 0 && dx < window.innerHeight * 3;
      raiz.classList.toggle("is-pinned", prender);
      raiz.style.height = prender ? (window.innerHeight + dx) + "px" : "";
      por();
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }
    trilho.addEventListener("focusin", function (e) {
      if (!raiz.classList.contains("is-pinned")) return;
      var item = e.target.closest(".vida__item");
      if (!item) return;
      var x = Math.min(dx, Math.max(0, item.offsetLeft - parseFloat(getComputedStyle(trilho).paddingLeft)));
      window.scrollTo({ top: raiz.getBoundingClientRect().top + window.scrollY + x, behavior: "instant" });
    });
    window.addEventListener("scroll", function () { if (!fila) { fila = true; requestAnimationFrame(por); } }, { passive: true });
    window.addEventListener("resize", medir);
    window.addEventListener("load", medir);
    largo.addEventListener("change", medir);
    medir();
  }

  /* ---------- tinta: a frase da casa enche de cor enquanto sobe ---------- */
  function tinta() {
    if (!CSS.supports("animation-timeline: view()") || calmo) return;
    document.querySelectorAll("[data-fill]").forEach(function (el) {
      var palavras = el.textContent.trim().split(/\s+/);
      el.setAttribute("aria-label", el.textContent.trim());
      el.textContent = "";
      palavras.forEach(function (p, i) {
        var s = document.createElement("span");
        s.setAttribute("aria-hidden", "true");
        s.textContent = p;
        el.append(s, i < palavras.length - 1 ? " " : "");
      });
      el.classList.add("is-filling");
    });
  }

  /* ---------- movimento ---------- */
  function animar(dias) {
    var nomeCalmo = document.querySelector(".hero__nome");
    if (calmo || !window.gsap) { if (nomeCalmo) nomeCalmo.classList.add("subiu"); }
    if (calmo) {
      // quem pede menos movimento vê o bailado parado, com o botão de tocar do navegador
      document.querySelectorAll("video[autoplay]").forEach(function (v) { v.pause(); v.controls = true; });
      return;
    }
    if (!window.gsap) return;
    var gsap = window.gsap;

    // o nome sobe de trás da própria linha
    var nomeTopo = document.querySelector(".hero__nome");
    var tl = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: function () { if (nomeTopo) nomeTopo.classList.add("subiu"); } });
    var linhas = document.querySelectorAll(".hero__nome .linha__dentro");
    tl.from(linhas[0], { yPercent: 110, duration: 1 })
      .from(linhas[1], { yPercent: 110, duration: 1 }, 0.12)
      .from(".hero__campo--mata", { yPercent: 12, duration: 1.2, ease: "expo.out" }, 0)
      .fromTo(".relevo.hero__nome", { "--d": 0 }, { "--d": 1, duration: 1.4, ease: "expo.out" }, 0.35)
      .from([".barra", ".hero__frase"], { y: 18, autoAlpha: 0, duration: 0.7, ease: "power2.out", stagger: 0.08 }, 0.55);

    luz();
    if (!window.ScrollTrigger) return;

    // o relevo do rodapé cresce quando o nome aparece
    gsap.fromTo(".rodape__nome", { "--d": 0 }, {
      "--d": 1, duration: 1.4, ease: "expo.out",
      scrollTrigger: { trigger: ".rodape", start: "top 75%", once: true }
    });

    // cada seção: título, depois texto, depois o resto
    document.querySelectorAll("main section").forEach(function (secao) {
      var partes = secao.querySelectorAll("[data-sobe]");
      if (!partes.length) return;
      gsap.from(partes, {
        y: 28, autoAlpha: 0, duration: 0.8, ease: "expo.out", stagger: 0.08,
        scrollTrigger: { trigger: secao, start: "top 82%", once: true }
      });
    });

    // os trabalhos chegam um a um, de lado, como cartões postos na mesa
    document.querySelectorAll(".trabalhos").forEach(function (lista) {
      gsap.from(lista.children, {
        y: 28, autoAlpha: 0, duration: 0.8, ease: "expo.out", stagger: 0.07,
        scrollTrigger: { trigger: lista, start: "top 85%", once: true }
      });
    });

    // a contagem conta até o número de dias
    var numero = document.querySelector("[data-numero]");
    if (numero && dias > 1) {
      var conta = { n: 0 };
      gsap.to(conta, {
        n: dias, duration: 1.2, ease: "expo.out",
        onUpdate: function () { numero.textContent = String(Math.round(conta.n)); },
        scrollTrigger: { trigger: numero, start: "top 90%", once: true }
      });
    }

    // as fotos da vida da casa abrem como janelas
    gsap.from(".vida__item", {
      clipPath: "inset(100% 0% 0% 0%)", duration: 1.1, ease: "expo.out", stagger: 0.08,
      scrollTrigger: { trigger: ".vida__trilho", start: "top 85%", once: true }
    });

    // o arroba entra de lado
    gsap.from(".contato__arroba", {
      y: 40, autoAlpha: 0, duration: 1.2, ease: "expo.out",
      scrollTrigger: { trigger: ".contato", start: "top 70%", once: true }
    });

    gsap.from(".rodape__nome", {
      yPercent: 40, autoAlpha: 0, duration: 1.1, ease: "expo.out",
      scrollTrigger: { trigger: ".rodape", start: "top 85%", once: true }
    });
  }

  /* ---------- a luz do relevo segue o ponteiro (só mouse) ---------- */
  function luz() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var nomes = document.querySelectorAll(".relevo");
    var gsap = window.gsap;
    var vaiX = [], vaiY = [];
    nomes.forEach(function (el) {
      vaiX.push(gsap.quickTo(el, "--lx", { duration: 0.8, ease: "power3.out" }));
      vaiY.push(gsap.quickTo(el, "--ly", { duration: 0.8, ease: "power3.out" }));
    });
    window.addEventListener("pointermove", function (e) {
      // a luz fica do lado do ponteiro; a espessura aparece do lado oposto
      var x = 0.5 + 0.6 * (window.innerWidth / 2 - e.clientX) / (window.innerWidth / 2);
      var y = 0.5 + 0.6 * (window.innerHeight / 2 - e.clientY) / (window.innerHeight / 2);
      vaiX.forEach(function (f) { f(x); });
      vaiY.forEach(function (f) { f(y); });
    }, { passive: true });
  }

  function iniciar() {
    var dias = marcarCalendario();
    tinta();
    barraFixa();
    if (window.Stage) { window.Stage.smooth(); window.Stage.init(); }
    trilhoLateral();
    animar(dias);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
