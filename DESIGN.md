# DESIGN.md — site do Céu das Matas

Leia antes de mexer no visual. Direção sorteada pela skill `design-ui`: **type-only-statement**
(seed 2111732350, 2026-12-22), topo "linha d'água", com a marca do painel (`cdm-admin`) mantida.

## Ideia
O nome da casa é uma paisagem: céu em cima, mata embaixo. O topo é dividido em dois campos
(céu claro e mata verde, linha d'água em 64%, 60% no celular). "CÉU DAS MATAS" fica inteiro no céu,
em alto-relevo (`.relevo`: seis camadas de text-shadow em tom escuro mais uma sombra de assento).
A espessura cresce ao carregar (`--d` de 0 a 1) e a luz segue o ponteiro (`--lx`, `--ly`).
O nome nunca é cortado entre as duas cores: ele troca de cor inteiro (`.na-mata`).

## Cor (tokens em css/site.css)
- `--ceu` #EEF3F4: fundo. `--ceu-2` #DCE6E2: um degrau abaixo.
- `--tinta` #0F2A24: texto corrido. `--suave` #45605A: só notas secundárias.
- `--petroleo` #003B4D: o botão e o nome sobre o céu.
- `--mata` #1F4A2C (verde do selo), `--mata-cartao` #275A37 (cartões do calendário) e `--mata-funda` #15361F (contato, dia nos cartões).
- Dourado #D4AF37: só no selo (`img/selo.svg`). Nunca em texto, botão ou fundo.

## Tipo
- Playfair Display 900, caixa alta: só o nome da casa (topo e rodapé).
- Open Sans em tudo o mais. Passos: nome 12.5vw · cartaz 7.2vw · título 46px · destaque 21px · corpo 18px · nota 15px.
- Fontes servidas do próprio site (`fonts/`), sem Google Fonts.

## Seções
Topo (linha d'água, cena 1) → Calendário (cartões no formato do cartaz da casa, dezembro e janeiro,
contribuição) → Salão (cena 2, a foto abre até a tela inteira) → A casa (fatos à esquerda, frase e
parágrafo, hinários) → Faixa de palavras → A vida da casa (galeria lateral com o vídeo do bailado)
→ Contato (o @ em letra grande) → Rodapé (o nome de novo, endereço, créditos).

## Movimento (GSAP e Lenis em js/vendor; cenas em js/cenas.js, o resto em js/site.js)
- Cena 1 "mata-sobe": a linha d'água sobe até o topo (`--agua`); quando passa do meio do nome,
  ele vira relevo claro sobre a mata (`.na-mata`).
- Cena 2 "janela": a foto do salão abre de `inset(26% 28%)` até a tela inteira; a frase sai antes.
- Galeria lateral presa à rolagem em telas ≥ 900px; no celular, fileira nativa com snap.
- Ao carregar, o nome sobe e ganha relevo; seções, cartões e fotos entram uma vez, em sequência;
  o contador de dias conta até o número; a frase de "A casa" enche de cor (scroll timeline).
- Barra fixa depois do topo: some ao descer, volta ao subir. Faixa de palavras em loop lento.
- Só transform, opacity e clip-path. Com `prefers-reduced-motion` ou sem script, tudo fica parado e visível.

## Proibido
Degradês, vidro, brilhos, sombras paradas, violeta/índigo, emoji, rótulos pequenos em caixa alta,
numeração 01/02, linhas finas, monoespaçada, cards com ícone, dados inventados.
Exceção pedida pela casa: os cartões do calendário seguem o cartaz (dia com zero, "07", e os ícones
de farda e hora), e o nome da casa em alto-relevo (text-shadow, só em `.relevo`).
O inspetor roda com `--allow icon-cards,numbering,text-shadow` por isso.
