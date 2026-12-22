# DESIGN.md — site do Céu das Matas

Leia antes de mexer no visual. Direção sorteada pela skill `design-ui`: **type-only-statement**
(seed 2111732350, 2026-12-22), topo "linha d'água", com a marca do painel (`cdm-admin`) mantida.

## Ideia
O nome da casa é uma paisagem: céu em cima, mata embaixo. O topo é dividido em dois campos
(céu claro e mata verde) e "CÉU DAS MATAS" atravessa a linha d'água. A metade de baixo de "MATAS"
é a mesma linha repintada em claro (`.linha__dentro[data-t]::after`), não uma segunda cópia do texto.

## Cor (tokens em css/site.css)
- `--ceu` #EEF3F4: fundo. `--ceu-2` #DCE6E2: um degrau abaixo, para ladrilhos.
- `--tinta` #0F2A24: texto corrido. `--suave` #45605A: só notas secundárias.
- `--petroleo` #003B4D: o botão e o nome sobre o céu.
- `--mata` #1F4A2C (verde do selo) e `--mata-funda` #15361F (contato): campos inteiros.
- Dourado #D4AF37: só no selo (`img/selo.svg`). Nunca em texto, botão ou fundo.

## Tipo
- Playfair Display 900, caixa alta: só o nome da casa (topo e rodapé).
- Open Sans em tudo o mais. Passos: nome 12.5vw · cartaz 7.2vw · título 46px · destaque 21px · corpo 18px · nota 15px.
- Fontes servidas do próprio site (`fonts/`), sem Google Fonts.

## Seções
Topo (linha d'água) → Calendário (cartaz: um trabalho por linha) → Rio (o único descanso, foto inteira)
→ A casa (fatos à esquerda, parágrafo largo) → Da mata (mural de ladrilhos 4×3) → Contato (o @ em letra grande)
→ Rodapé (o nome de novo, endereço, créditos das fotos).

## Movimento (GSAP em js/vendor, lógica em js/site.js)
O nome sobe de trás da própria linha ao carregar; cada seção entra em sequência uma vez; a foto do rio
se aproxima com a rolagem. Só transform e opacity. Com `prefers-reduced-motion`, nada se move.

## Proibido
Degradês, vidro, brilhos, sombras paradas, violeta/índigo, emoji, rótulos pequenos em caixa alta,
numeração 01/02, linhas finas, monoespaçada, cards com ícone, dados inventados.
