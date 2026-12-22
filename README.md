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
Os trabalhos ficam em `index.html`, na seção `#calendario`: um `<li class="trabalho">` por trabalho,
dentro do `<ul class="trabalhos">` de cada mês, no formato do cartaz da casa (dia, dia da semana,
nome, hinário, farda e hora). O `data-data` (AAAA-MM-DD) é o que o script usa: ele apaga os que já
passaram, destaca o próximo pela data de Manaus, escreve a frase do próximo trabalho, o contador
de dias e o texto do botão. Atualize também a Contribuição e a lista de hinários em "A casa".

## Estrutura
- `index.html`, `css/site.css`, `js/site.js` (calendário, barra fixa, galeria lateral, entradas)
- `js/cenas.js` as duas cenas de rolagem (a mata sobe no topo; o salão abre de uma janela)
- `css/stage.css` e `js/vendor/stage.js` o palco das cenas (skill design-ui)
- `js/vendor/` GSAP 3.15.1 (gsap e ScrollTrigger) e Lenis 1.3.32 (rolagem suave no mouse)
- `fonts/` Open Sans e Playfair Display (variáveis, woff2)
- `img/` fotos e vídeo otimizados (webp, mp4) e o selo em SVG
- `assets/` originais das duas fotos do Wikimedia e `credits.json` (não vão para o ar)
- `assets/casa/` fotos e vídeos originais da casa (fora do git e do deploy)
- `DESIGN.md` decisões de visual

## Fotos
As fotos e o vídeo do bailado são do acervo da casa (originais em `assets/casa/`). A flor do jagube
e a folha da rainha vêm do Wikimedia Commons, com crédito no rodapé.

## Deploy
O repositório está ligado ao projeto `ceu-das-matas-site` na Vercel: push no `main` publica em produção.
