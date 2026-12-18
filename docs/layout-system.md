# Sistema de layout

Contrato permanente para as próximas atualizações. Preserve a direção visual,
as fotografias, os textos e os movimentos aprovados fora do escopo solicitado.

## Referências compartilhadas

- Tokens em `src/layout-system.css`, importados após os estilos legados.
- `.section-shell`: largura máxima `80rem`, centralizada, com as mesmas margens
  laterais no hero, nas seções e no rodapé. Não crie containers com outra largura.
- `--layout-gutter`: margem responsiva entre `1.125rem` e `3.75rem`; em celulares,
  considera as áreas seguras do dispositivo.
- `--layout-gap`: intervalo entre colunas de `1.25rem` a `3rem`.
- `.layout-grid`: 12 colunas `minmax(0, 1fr)` em desktop e quatro em celular.
  Sobre usa 6/6 e FAQ 5/7; layouts editoriais podem variar sobre o mesmo container.
- `--space-section`: respiro vertical de `4rem` a `8rem`. Painéis narrativos sticky
  mantêm suas alturas e distâncias de animação, sem introduzir recortes no ancestral.
- Escala interna: `--space-1/2/3/4/5/6/8/10/12` (4, 8, 12, 16, 20, 24, 32, 40 e 48px
  com fonte-base de 16px). `--space-heading` regula a separação entre título e texto.
- Superfícies têm padding próprio. A navegação flutuante alinha seu conteúdo ao
  container no desktop; no celular, sua superfície alinha às margens e inclui padding
  para manter controles confortáveis.

## Responsividade e movimento

- `760px`: leitura compacta e formulários em coluna única.
- `960px`: composições fotográficas em uma coluna; telas baixas até `500px` usam
  fluxo natural nos painéis narrativos.
- `1180px`: navegação passa ao menu compacto existente.
- Testar 320, 360, 390, 430, 760, 768, 960, 1024, 1280, 1440 e 1920px, além de
  paisagem e aumento de texto. Verificação DOM sem motor de layout não comprova
  ausência de overflow ou enquadramento: complementar com navegador real.
- Não resolva overflow com `overflow-x: hidden` global. Corrija o componente.
- Use `minmax(0, 1fr)`/`min-width: 0`, textos quebráveis e imagens sem distorção.
- Preserve Instrument Serif/Inter, roxo `#5F4A8B`, azul `#78A2D2`, amarelo `#FEFFAF`.
- O botão flutuante do WhatsApp usa verde `#128C4E`, conforme a revisão solicitada;
  essa cor pertence ao componente e não substitui a paleta institucional.
- Reveals usam `opacity`/`transform`, funcionam sem animação e respeitam
  `prefers-reduced-motion`. Nunca esconda informação essencial dependendo de JS.
- Mantenha foco visível, labels, teclado e áreas de toque de pelo menos 44px.

## Validação antes de concluir

Executar TypeScript, build com pré-renderização das duas rotas e testes de
interação. Conferir os mesmos limites de container, imagens carregadas, teclado,
mapa por interação, estados do formulário e ausência de links fictícios.
Registrar limites reais da revisão visual. Não publicar automaticamente.
