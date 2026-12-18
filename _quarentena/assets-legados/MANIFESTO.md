# Assets legados preservados

Auditoria de 15 de dezembro de 2026. Estes cinco arquivos foram movidos, sem exclusão ou alteração de conteúdo, porque não têm referência no código ativo, nos geradores ou na documentação de uso do projeto. A restauração consiste em copiar cada arquivo de volta ao caminho original listado abaixo.

| Caminho original | Tamanho em bytes | Motivo |
| --- | ---: | --- |
| `header-image-geane.png` | 7.987.504 | Fotografia antiga na raiz, sem import ou referência. |
| `public/images/header/geane-480.webp` | 17.014 | Variante antiga, sem referência em HTML, TSX, CSS ou scripts. |
| `public/images/header/geane-800.webp` | 47.160 | Variante antiga, sem referência em HTML, TSX, CSS ou scripts. |
| `public/images/header/geane-1200.webp` | 104.578 | Variante antiga, sem referência em HTML, TSX, CSS ou scripts. |
| `public/images/header/geane-1800.webp` | 193.466 | Variante antiga, sem referência em HTML, TSX, CSS ou scripts. |

## Provas e impacto esperado

- Busca por `header-image-geane`, `images/header`, `geane-480`, `geane-800`, `geane-1200` e `geane-1800` em `src/`, `scripts/`, `index.html` e `README.md`: nenhuma referência de uso encontrada antes da movimentação.
- Os imports ativos do hero apontam para `site-foto-geane-secao-1.png`; os da seção Sobre apontam para `image-geane-1.png`, `image-geane-2.png` e `image-geane-3.png`. Nenhum desses quatro originais foi movido.
- A configuração do Vite não importa `_quarentena/`; a pasta está fora de `public/` e de `src/`. Os arquivos preservados não são copiados para `dist/` por padrão.
- Total preservado em quarentena: 8.349.722 bytes. A redução esperada na distribuição é de 362.218 bytes, correspondente às quatro variantes antes copiadas automaticamente de `public/`. Mover arquivos não libera espaço em disco.
- O inventário em [inventario.json](inventario.json) registra caminho, tamanho e SHA256 de cada arquivo para comparação e restauração.
- Impacto visual esperado: nenhum, pela ausência de referências. A revisão final de build e navegador deve confirmar esse resultado.

Não foram retiradas outras imagens com procedência ou uso duvidoso. A decisão sobre excluir definitivamente estes arquivos permanece com o responsável pelo projeto.
