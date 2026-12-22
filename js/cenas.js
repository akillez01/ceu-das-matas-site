/* Céu das Matas · as cenas de rolagem, no palco compartilhado (js/vendor/stage.js).
   Sem script, com menos movimento ou se o GSAP falhar, cada cena é uma seção comum já composta. */
(function () {
  "use strict";
  var Scenes = window.Scenes = window.Scenes || {};
  var Stage = window.Stage;
  if (!Stage) return;

  /* CENA 1 · a mata sobe e cobre o céu.
     A linha d'água sobe até o topo; quando alcança o meio do nome, o nome troca de cor inteiro
     (nunca fica cortado ao meio), e a página entra no verde do calendário sem corte. */
  Scenes["mata-sobe"] = function (root, opts) {
    opts = opts || {};
    var nome = root.querySelector(".hero__nome");

    function construir(tl, ctx) {
      var palco = ctx.stage;
      var meio = null;
      function medir() {
        var base = palco.getBoundingClientRect(), r = nome.getBoundingClientRect();
        meio = (r.top - base.top + r.height / 2) / base.height;
      }
      var inicio = parseFloat(getComputedStyle(root).getPropertyValue("--linha-dagua")) / 100 || 0.64;
      var agua = { y: inicio };
      function pintar() {
        if (meio === null) medir();
        root.style.setProperty("--agua", (agua.y * 100).toFixed(3) + "%");
        nome.classList.toggle("na-mata", agua.y < meio);
      }
      window.addEventListener("resize", function () { meio = null; });

      tl.to(ctx.q(".barra"), { autoAlpha: 0, y: -24, duration: 0.3 }, 0)
        .to(ctx.q(".hero__frase"), { autoAlpha: 0, y: 24, duration: 0.25 }, 0)
        .to(agua, { y: 0, duration: 0.9, ease: "power1.inOut", onUpdate: pintar }, 0.05)
        .to(nome, { scale: 0.92, duration: 0.9, ease: "power1.inOut" }, 0.05);
    }

    return Stage.scene(root, {
      hold: opts.hold || 1,
      scrub: Stage.lenis ? true : 0.5,
      build: construir,
      phone: "same",
      rest: function () { root.style.removeProperty("--agua"); nome.classList.remove("na-mata"); }
    });
  };

  /* CENA 2 · o salão abre de uma janela até a tela inteira. */
  Scenes["janela"] = function (root, opts) {
    opts = opts || {};
    function construir(janelaY, janelaX) {
      return function (tl, ctx) {
        tl.fromTo(ctx.q(".janela__quadro"),
            { clipPath: "inset(" + janelaY + " " + janelaX + " " + janelaY + " " + janelaX + ")" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power2.inOut" }, 0.1)
          .fromTo(ctx.q(".janela__quadro img"), { scale: 1.22 }, { scale: 1, duration: 0.7, ease: "power2.inOut" }, 0.1)
          .to(ctx.q(".janela__frase"), { yPercent: -60, autoAlpha: 0, duration: 0.14 }, 0.02)
          .fromTo(ctx.q(".janela__legenda"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.8);
      };
    }
    return Stage.scene(root, {
      hold: opts.hold || 1.4,
      scrub: Stage.lenis ? true : 0.5,
      build: construir("26%", "28%"),
      phone: { build: construir("24%", "8%") }
    });
  };
})();
