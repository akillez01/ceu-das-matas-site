# Céu das Matas · site institucional

Página única e estática (HTML, CSS e JS, sem build) da igreja do Santo Daime Céu das Matas,
Rua Caravelle, 13E, Tarumã, Manaus. O painel administrativo é outro projeto (`Em Prod/cdm-admin`).

## Rodar localmente
```bash
python3 -m http.server 8080
# abra http://localhost:8080
```
Para ver o calendário em outra data: `http://localhost:8080/?hoje=2026-12-30`.

## Atualizar o calendário
Os trabalhos ficam em `index.html`, na lista `.cartaz`. Cada `<li>` tem `data-data` (AAAA-MM-DD),
`data-hora`, `data-hinario`, `data-farda` e `data-nome`. O script marca os que já passaram e calcula
o próximo pela data de Manaus. Atualize também a lista de hinários na seção "A casa".

## Estrutura
- `index.html`, `css/site.css`, `js/site.js`
- `js/vendor/` GSAP 3.15.1 (gsap e ScrollTrigger)
- `fonts/` Open Sans e Playfair Display (variáveis, woff2)
- `img/` fotos otimizadas (webp) e o selo em SVG
- `assets/` originais das fotos e `credits.json` com fonte e licença de cada uma (não vão para o ar)
- `DESIGN.md` decisões de visual

## Fotos
As fotos atuais vêm do Wikimedia Commons, com crédito no rodapé. Para usar fotos da casa
(Instagram @ceudasmatas), salve os arquivos em `assets/casa/` e troque as imagens em `img/`.
