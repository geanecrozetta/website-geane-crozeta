# Geane Crozeta · Psicologia

Site institucional single-page em React, TypeScript e Vite. Identidade editorial com Instrument Serif e Inter hospedadas localmente, grafismos SVG e animações nativas de CSS. Possui formulário de primeiro contato com integração de recebimento configurável. Não utiliza CMS, blog ou ferramentas de rastreamento.

## Desenvolvimento

Requer Node.js 22.18+ e npm. A revisão de 15/12/2026 usou Node 26.13.1 e npm 11.20.0.

```sh
npm ci
npm run dev
```

```sh
npm run check
npm run lint
npm test
npm run build
npm run preview
```

O build estático é gerado em `dist/`.

No PowerShell com scripts `.ps1` bloqueados, use `npm.cmd` no lugar de `npm`,
sem alterar a política de execução. O Node precisa estar no PATH.

Copie `.env.example` para `.env` somente para configurar o endpoint HTTPS de
contato já aprovado. O valor vazio mantém o envio desabilitado. Credenciais
do receptor pertencem ao servidor, conforme `server/contact.env.example`.

ESLint e Prettier estão configurados. `npm run format` aplica formatação ao código;
não é necessário executá-lo para publicar. A revisão evitou reformatar o legado.

### Publicação

A configuração existente em `.openai/hosting.json` identifica o projeto Sites
e a pasta `dist`. A hospedagem é estática: não executa o receptor Node do formulário.
Após os checks, gere `dist` com `npm run build` e revise com `npm run preview`.
Somente com autorização de publicação, envie a versão revisada pelo fluxo da
hospedagem Sites, preservando o público de acesso escolhido e verificando o
resultado do deploy. Não envie pastas de origem, `_quarentena` ou credenciais
como arquivos públicos. Em outro host, publique somente `dist`, preserve a rota
`/politica-de-privacidade` e configure respostas HTTP 404 reais para URLs inválidas.

O relatório completo, as limitações e os prints estão em
[RELATORIO-RAIO-X.md](RELATORIO-RAIO-X.md). Nenhuma alteração desta revisão foi publicada.

## Conteúdo e informações finais

Os textos institucionais estão em `src/content.ts`. Os contatos e links externos oficiais estão centralizados em `src/contacts.ts`. O WhatsApp confirmado é usado em todos os pontos de contato, com mensagens distintas para contato, agendamento e privacidade. O componente `AppointmentButton` mantém a copy “Agende uma consulta” e a mesma mensagem em todos os CTAs de agendamento.

O LinkedIn confirmado, `https://www.linkedin.com/in/geane-crozeta-5aa383456/`, está disponível nos ícones da seção Sobre e do rodapé. O botão flutuante do WhatsApp abre diretamente a conversa com o número oficial, sem menu de opções.

Dados pendentes, que não geram links nem informações públicas:

- Endereço de e-mail completo.
- CNPJ opcional, preenchido somente após confirmação e autorização; nunca substituir por CPF.

O endereço textual do consultório e os horários já estão preenchidos em `src/contacts.ts` e aparecem na seção Localização. A procedência desses dados não foi verificada nesta auditoria; confirme-os com a profissional antes da publicação. Os links e o iframe do Google Maps usam uma busca textual pelo endereço configurado, sem place ID fixo.

A responsável pela operação do site e o canal de privacidade foram confirmados pelo usuário em 7 de dezembro de 2026: Geane Aparecida Crozeta e o WhatsApp oficial. A política independente está em `/politica-de-privacidade`. O build gera também `dist/politica-de-privacidade/index.html`, permitindo acesso direto e recarregamento da rota sem depender de um fallback de SPA.

A política descreve fontes locais, formulário de primeiro contato, ausência de analytics pelo app, canais externos e infraestrutura Sites. Não é uma certificação de conformidade. Revise o texto quando fornecedores, tecnologias ou operações de dados mudarem. O iframe do Maps já está no HTML com `loading="lazy"`: o navegador pode carregá-lo automaticamente quando a seção se aproxima da área visível, sem clique prévio. Esse carregamento comunica dados ao Google e precisa ser descrito de forma consistente na política.

O título institucional é “Geane Crozeta Psicóloga”. `src/seo.ts` centraliza títulos, descrições, canonical e dados estruturados. O build pré-renderiza as duas páginas em HTML completo e o React reutiliza esse conteúdo por hidratação. Também são gerados `robots.txt`, `sitemap.xml` e metadados Open Graph/Twitter com a fotografia atual. A configuração de acesso continua restrita por escolha do usuário; a indexação pública depende de acesso público à hospedagem.

Os favicons usam o G real da fonte local Instrument Serif em contorno vetorial, sobre fundo roxo. `scripts/generate-brand-icons.mjs` reproduz SVG, PNG e ICO; as ferramentas de geração ficam fora das dependências do app.

O hero desktop também oferece `public/images/desktop/hero-3840.webp`, gerado sem
perda por `scripts/generate-desktop-hero.mjs`. O script verifica a fotografia
original por SHA-256 e compara os pixels RGBA antes de salvar. O PNG permanece
como fallback e imagem de compartilhamento. A geração usa Sharp externo ao app,
configurável por `GEANE_IMAGE_TOOLS`; o build normal não precisa dessa ferramenta.

Em celulares até 760px e aparelhos deitados até 960px com altura até 500px, a narrativa e os serviços usam rolagem natural: não há painéis fixos nem distâncias adicionais para revelar conteúdo. O desktop mantém as animações aprovadas. `src/mobile.css` reúne o enquadramento do hero, o menu, as margens de segurança e os controles de toque. As demais seções mantêm seus ajustes responsivos nos próprios arquivos CSS.

As fotografias possuem versões WebP responsivas com os originais em PNG como alternativa. `scripts/generate-responsive-images.mjs` gera essas cópias sem retoque, usando Sharp instalado fora das dependências do app. A fotografia original continua sendo a referência para a imagem de compartilhamento.

A seção Sobre importa as três fotografias fornecidas em `image-geane-1.png`, `image-geane-2.png` e `image-geane-3.png`, mantendo as inclinações e transparências dos próprios arquivos. `scripts/generate-about-images.mjs` gera WebPs responsivos sem retoque e `src/about-photos.css` organiza a composição desktop e a versão mobile. O hero continua importando diretamente `site-foto-geane-secao-1.png`, na raiz; o Vite inclui um hash no endereço de produção. Não existe abertura fixada ao scroll: a entrada é automática e respeita `prefers-reduced-motion`.

## Grid e manutenção

O contrato permanente de layout está em [docs/layout-system.md](docs/layout-system.md)
e em `AGENTS.md`. As atualizações futuras devem usar `.section-shell`, os tokens
de `src/layout-system.css`, as 12 colunas desktop e a mesma escala de espaçamento.
As composições editoriais e os movimentos existentes são preservados. Não corrija
overflow escondendo a rolagem horizontal da página inteira.

## Formulário e pendências de configuração

A hospedagem Sites configurada em `.openai/hosting.json` é estática. A interface
não simula recebimentos: sem `VITE_CONTACT_FORM_ENDPOINT`, mantém o envio
desabilitado. A pendência fica documentada internamente, sem aviso promocional no
formulário. O WhatsApp continua disponível nos demais canais do site. O popup e o
som só acontecem após uma resposta válida de recebimento do servidor. Os dados
permanecem apenas na memória da página durante o preenchimento; erros não apagam
as respostas e não há armazenamento em `localStorage` ou envio a analytics.

O endpoint deve aceitar POST JSON por HTTPS e confirmar explicitamente `ok`,
`received` e um `receiptId`. A estrutura de servidor e suas instruções ficam em
`server/`; é necessário hospedar esse receptor, configurar o canal de recebimento
autorizado e revisar seus fornecedores, acesso e retenção antes da ativação. Veja
[server/CONTACT-INTEGRATION.md](server/CONTACT-INTEGRATION.md). Não
coloque tokens/segredos em variáveis `VITE_*` e não invente um email de destino.

O e-mail `contato@psigeanecrozeta` é exibido exatamente como fornecido, sem link
`mailto:` enquanto não houver confirmação do endereço completo. O mapa usa uma busca
textual pelo endereço configurado; esta auditoria não verificou a procedência do
endereço, dos horários nem a correspondência do resultado com o consultório.

O carrossel de feedbacks está implementado em `src/components/Feedbacks.tsx`, com navegação circular por botões e teclado. Em 8 de dezembro de 2026, o usuário solicitou a exibição dos nove relatos e forneceu os nomes e textos completos. A seção mostra um relato por vez, com o nome, cinco estrelas e o texto, mantendo a ordem enviada e sem rotação automática.

## Organização

- `src/App.tsx`: seções, navegação e seleção da página de privacidade.
- `src/components/Hero.tsx`: fotografia atual e apresentação com identificação profissional.
- `src/components/ClinicalJourney.tsx`: áreas de atuação e timeline do processo, sem fotografia.
- `src/components/Feedbacks.tsx`: relatos e carrossel de feedbacks.
- `src/components/AppointmentButton.tsx`: CTA de agendamento compartilhado.
- `src/components/Location.tsx`: informações de atendimento e iframe do Maps por busca textual, com carregamento lazy automático.
- `src/components/ContactForm.tsx`: formulário, validação, estados de envio e confirmação acessível.
- `src/components/WhatsAppWidget.tsx`: botão flutuante que abre diretamente a conversa no WhatsApp oficial.
- `src/components/PrivacyPage.tsx`: política independente e sumário acessível.
- `src/contacts.ts`: contatos oficiais, mensagens e campos pendentes.
- `src/seo.ts` e `scripts/prerender-site.mjs`: metadados e HTML estático das páginas.
- `src/content.ts`: textos, contatos e dados configuráveis.
- `src/components/Artwork.tsx`: composições SVG da marca.
- `src/components/Dialog.tsx`: janela nativa com foco contido e retorno de foco.
- `src/styles.css`: tokens, layouts responsivos e movimento reduzido.
- `src/layout-system.css` e `docs/layout-system.md`: contrato compartilhado de grid e espaçamento.
- `src/mobile.css`: refinamentos compartilhados para celular e telas baixas.
- `public/fonts/`: fontes locais e licenças.
- `.openai/hosting.json`: identificação e configuração do Site privado.
- `_quarentena/assets-legados/`: imagens antigas sem referência no código ativo, preservadas com manifesto e fora da saída do build.

Os componentes usam HTML semântico, estados de foco, navegação por teclado, accordions com atributos ARIA, diálogos nativos e `prefers-reduced-motion`. A revisão visual em dispositivos reais complementa as verificações de compilação.
