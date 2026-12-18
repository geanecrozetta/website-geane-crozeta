# Raio-X do site Geane Crozeta

Data: 15/12/2026. Branch: `revisao-geral`. Revisão local, sem publicação. Os resultados de testes comprovam somente os cenários descritos, não certificam serviços externos, práticas clínicas ou conformidade jurídica.

## 1. Resumo executivo

| Área | Semáforo | Situação |
| --- | --- | --- |
| Funcionamento | Amarelo | Navegação funciona; recebimento real do formulário não configurado. |
| Responsividade | Verde com ressalvas | 13 larguras sem overflow padrão; correções para texto ampliado; faltam dispositivos físicos. |
| Código e organização | Verde | TypeScript, lint, build e testes passam; legado foi preservado com segurança. |
| Performance | Verde | Desktop melhorou de 80 para 94; mobile de 96 para 98 no Lighthouse local. |
| SEO | Amarelo | Metadados e HTML completos; acesso privado e ausência de tratamento próprio de 404. |
| Acessibilidade | Amarelo | Foco e regiões corrigidos; contraste durante animações e alguns alvos pequenos permanecem. |
| Segurança | Amarelo | Audit sem vulnerabilidades conhecidas; operação do receptor ainda precisa ser definida. |
| Conteúdo | Amarelo | Endereço, horários, e-mail incompleto, alegações e depoimentos precisam de revisão da responsável. |

**Não está pronto para lançamento público completo com formulário funcional.** Bloqueiam esse lançamento o recebimento real não configurado e a validação das informações e da operação de dados. Há também pendências técnicas de acessibilidade e 404. Nenhum deploy foi realizado.

## 2. O que foi feito

### Ponto de restauração e commits

O projeto já tinha Git e alterações locais. Criei a branch antes de modificar arquivos e registrei o estado encontrado, incluindo essas alterações, sem sobrescrevê-las. O ambiente não tinha identidade Git configurada; os novos commits identificam o agente como `Codex`, usando um endereço local de identificação, sem configurar identidade global.

| Commit | Alteração |
| --- | --- |
| `ac00349` | Ponto de restauração anterior ao raio-X. |
| `746fae4` | ESLint, Prettier, scripts de testes, exemplo de ambiente e documentação da sanitização intencional. |
| `4c1aebf` | Correção dos caminhos das imagens importadas no HTML pré-renderizado e três testes de regressão. |
| `cc25cfe` | Cinco assets em quarentena, documentação factual da localização e retirada do travessão do título Lattes. |
| `46a8b79` | Hero desktop WebP lossless, gerador reproduzível e fallback PNG preservado. |
| `c96fb3e` | Retorno do foco ao botão de envio ao fechar o modal de confirmação. |
| `b15f291` | Regiões acessíveis distintas no carrossel e no atalho de WhatsApp. |
| `b6a6a5b` | Grids compactos e aviso de privacidade sem transbordamento com texto ampliado. |
| `1e41c5d` | Arquivos locais `*.env` do receptor ignorados pelo Git; exemplos preservados. |

Os commits complementares de responsividade e documentação podem ser consultados por `git log --oneline` nesta branch. Todos os arquivos finais foram validados juntos, com build e testes locais; os logs ficam em `artifacts/raio-x/`. Houve builds intermediários após a configuração das ferramentas, após as primeiras correções e após os ajustes adicionais de acessibilidade e fonte ampliada.

### Bugs corrigidos e limites das mudanças

- O pré-render deixava `/image-geane-1.png`, `/image-geane-2.png` e `/image-geane-3.png` no HTML, mas a produção emite arquivos com hash em `assets/`. Os navegadores com WebP mascaravam a falha do fallback PNG. Agora o mapeamento usa os assets emitidos pelo Vite, inclusive URLs de preload, preservando arquivos públicos e URLs externas.
- No envio com recibo válido, fechar o modal por Escape deixava o foco no `BODY`. Uma referência estável ao botão de envio agora devolve o foco ao controle correto. O teste em navegador reproduziu o defeito antes e passou depois.
- Carrossel e seção externa tinham regiões com o mesmo nome. O carrossel interno agora é um grupo acessível; o atalho de WhatsApp é uma região complementar identificada. Não houve alteração de aparência.
- O grid da Localização mantinha 12 colunas no mobile mesmo com filhos em linha inteira. Com fonte raiz de 200%, os intervalos ultrapassavam o container. O breakpoint existente agora usa uma coluna, como outros componentes compactos do projeto.
- A lista de opções do formulário usava coluna automática com largura mínima baseada no texto. A coluna passou a `minmax(0, 1fr)`, evitando recorte com texto ampliado. O aviso de privacidade também permite redução de largura e quebra de palavras em telas estreitas.
- O hero desktop recebeu WebP lossless de 3840 x 1920. A comparação dos pixels RGBA decodificados foi idêntica. O arquivo caiu de 3.641.151 para 1.253.762 bytes: economia de 2.387.389 bytes, ou 65,57% por solicitação da imagem desktop. O mobile, o enquadramento, o PNG original e a imagem de compartilhamento foram preservados.
- Nenhuma cor, fonte, seção, ordem ou texto institucional foi redesenhado. A narrativa sticky desktop e o fluxo natural mobile foram mantidos. O único ajuste editorial visível por atributo foi trocar o travessão do título Lattes por dois-pontos.

### Reconhecimento da stack

| Item | Estado encontrado e validado |
| --- | --- |
| Aplicação | React 19.3.1 e ReactDOM 19.3.1, instalados pelo lock existente. |
| Linguagem | TypeScript 5.9.3 com `strict`, `noUnusedLocals` e `noUnusedParameters`. |
| Build | Vite 7.3.8 e plugin React 5.2.0. |
| Ícones e estilos | Lucide React 0.468.0, CSS e SVG locais; Inter e Instrument Serif WOFF2 locais. |
| Gerenciador e runtime usados | npm 11.20.0 e Node 26.13.1. Mínimo documentado: Node 22.18.0. |
| Entrada | `index.html`, `src/main.tsx`, `src/App.tsx`. |
| Páginas | `/` e `/politica-de-privacidade`, incluindo versões HTML e diretório da política. |
| Conteúdo e contatos | `src/content.ts`, `src/contacts.ts`, além dos textos próprios de componentes. |
| Receptor opcional | Node nativo em `server/`; separado da hospedagem estática. |
| Hospedagem configurada | Sites, provider Cloudflare, identificado em `.openai/hosting.json`, saída `dist`. |

Não há roteador dedicado, CMS ou banco de dados no frontend. O build usa React SSR para gerar HTML completo e depois hidrata esse mesmo conteúdo no navegador. `scripts/` reúne pré-render e geradores de assets; `public/` contém fontes, marcas e imagens públicas; `docs/` contém o contrato de layout e esta evidência; `_quarentena/` preserva material fora da distribuição.

## 3. Removidos ou movidos para quarentena

Nenhum arquivo de conteúdo foi excluído definitivamente nesta revisão.

| Caminho original | Tamanho | Motivo e impacto |
| --- | ---: | --- |
| `header-image-geane.png` | 7.987.504 bytes | Sem referência em app, imports, scripts, README e entrada HTML. Preservado; já não participava do build. |
| `public/images/header/geane-480.webp` | 17.014 bytes | Sem consumidor; era copiado automaticamente para `dist`. |
| `public/images/header/geane-800.webp` | 47.160 bytes | Mesmo caso. |
| `public/images/header/geane-1200.webp` | 104.578 bytes | Mesmo caso. |
| `public/images/header/geane-1800.webp` | 193.466 bytes | Mesmo caso. |

Destino: [`_quarentena/assets-legados/`](./_quarentena/assets-legados/), preservando os caminhos. [Manifesto](./_quarentena/assets-legados/MANIFESTO.md) e [inventário com SHA-256](./_quarentena/assets-legados/inventario.json) registram a prova e permitem restauração.

**Total preservado: 8.349.722 bytes. Espaço liberado em disco: zero. Redução de arquivos antigos na distribuição: 362.218 bytes.** O novo WebP é um arquivo adicional de 1.253.762 bytes: por manter o PNG como fallback, a pasta de distribuição cresce aproximadamente 891.544 bytes líquidos em assets, embora a transferência normal do hero desktop diminua 2,39 MB. Não confundir tamanho da pasta com bytes baixados pelo visitante.

Não foram removidos:

- PNGs ativos das fotos Sobre e hero, usados por imports, fallback e geradores.
- `public/images/geane-formada-image00.png`, entrada explícita de gerador.
- Derivados antigos `geane-hero-*` e `geane-sobre-*`, 337.790 bytes: sem consumidor atual no navegador, mas com procedência em geradores. Rever como conjunto em manutenção posterior.
- Fontes: todas as três WOFF2 são usadas. Não foram encontradas duplicatas exatas entre arquivos de `public/`.
- CSS legado, exports antigos e variantes de SVG sem consumidores: a cascata extensa exige uma revisão específica para não modificar composições existentes.

## 4. Resultados dos testes

### Ambiente, instalação, TypeScript, lint, build e dependências

| Verificação | Resultado |
| --- | --- |
| `npm ci` | Passou. A primeira tentativa encontrou `EPERM` porque Vite/esbuild estavam em uso; após encerrar somente os processos do projeto, a reinstalação passou. |
| `npm ls --depth=0` | Sem dependências ausentes ou inválidas. Todas as dependências do runtime têm uso confirmado. |
| `npm audit` antes e depois | Zero vulnerabilidades conhecidas reportadas nas duas consultas. Não é garantia contra falhas ainda não catalogadas. |
| Atualizações | Nenhuma versão preexistente do lock foi alterada. Ferramentas de qualidade foram adicionadas somente ao desenvolvimento. Não foram feitas migrações major desnecessárias. |
| `npm run check` | Passou. |
| `npm run lint` | Passou com zero erros e zero avisos. A regex que rejeita controles de entrada tem exceção local documentada. |
| `npm test` | 17/17: 14 testes do receptor e 3 de mapeamento de assets do pré-render. |
| `npm run build` | Passou, incluindo pré-render de home e política; sem avisos relevantes do Vite/TypeScript. |
| Dev e produção | Dev executado em loopback; build servido por HTTP local em navegador real, separadamente do dev. |

A máquina não oferecia `node`, `npm` e `git` no PATH inicial. Usei instalações já existentes nas ferramentas locais do Codex, sem mudar o PATH global. No PowerShell, `npm.ps1` estava bloqueado pela política existente: foi usado `npm.cmd`, sem alterar essa política. Os avisos Git sobre LF/CRLF dizem respeito aos finais de linha no Windows, não a falhas da aplicação.

### Páginas, navegação e links

- Home e política abrem; acesso direto e reload da política funcionaram. Cada HTML emitido contém um H1. Voltar e avançar foram exercitados em navegador real.
- Menu compacto abre, fecha com Escape e devolve foco ao botão; link Sobre atualiza a âncora e fecha o menu.
- Skip link é o primeiro foco por Tab e leva ao `main#conteudo`.
- FAQ abriu por clique e fechou por Enter. Carrossel avançou e voltou com setas do teclado, com nove relatos e sem rotação automática.
- Foram verificados 24 links de âncora no HTML e os destinos da navegação, sem ID ausente.
- WhatsApp: três URLs de intenção responderam HTTP 200 e redirecionaram ao serviço de conversa. **Nenhuma mensagem foi enviada.**
- Instagram e Facebook responderam 200. LinkedIn respondeu 999, bloqueando automação. Doctoralia e Lattes tiveram timeout de conexão na consulta. Esses resultados não comprovam link quebrado nem disponibilidade para todos os visitantes; falta revisão manual.
- Google Maps de busca e embed responderam 200. Isso não confirma a precisão geográfica do endereço. O iframe existente carrega automaticamente por lazy loading ao se aproximar da seção, sem etapa de clique.
- E-mail incompleto é exibido sem `mailto:`. Não existe envio de e-mail por esse texto.
- URL desconhecida no dev respondeu 200 e exibiu home. O servidor estático de QA devolve 404 para arquivo inexistente, mas o app não possui página própria de erro. Não foi comprovado o comportamento 404 da hospedagem final.

[Evidência dos links](./docs/raio-x/evidencias/links.md).

### Formulário: o que é real e o que foi simulado

**Estado entregue: envio desabilitado, pois `VITE_CONTACT_FORM_ENDPOINT` está vazio. Não há caixa de entrada ou destino de recebimento configurado.** O WhatsApp é o canal funcional alternativo existente.

O formulário contém validação real no navegador; o receptor separado revalida os dados. O sucesso exige HTTP válido e JSON com `ok: true`, `received: true` e `receiptId` válido. Um simples HTTP 200 não basta. Há máscara de telefone, consentimento específico, campo Outro condicional, honeypot, limites e proteção contra repetição no receptor.

Em um harness local com o componente real, Edge real e três POST interceptados exclusivamente no navegador, passaram oito cenários:

1. Vazio: erros locais, foco no primeiro campo, nenhuma requisição.
2. Telefone, campos condicionais e consentimento: validação e máscara corretas.
3. Pendente: controles desabilitados, `aria-busy` e nenhum sucesso antecipado.
4. HTTP 200 sem recibo: mantém respostas, mostra falha e não abre modal.
5. HTTP 500: mantém respostas e identificador da tentativa para repetir com segurança.
6. Recibo válido simulado: abre modal e limpa os campos somente depois da confirmação.
7. Tab no modal: não alcança os controles interativos de fundo.
8. Escape: fecha e devolve foco ao botão de envio após a correção.

Antes, o cenário 8 falhava deixando foco no BODY. [Antes](./docs/raio-x/evidencias/contact-browser-before.json) e [depois](./docs/raio-x/evidencias/contact-browser-after.json). O erro 500 no console desse harness foi provocado pelo teste, não pela navegação normal. Os testes de backend também usam entrega simulada. **Nenhum destes testes comprova entrega real a e-mail, WhatsApp, planilha ou API externa.** Som de confirmação não foi validado por escuta humana.

### Responsividade e visual

Navegador: Microsoft Edge real headless, versão registrada nos JSONs. Trata-se de motor de renderização real controlado por Playwright, não de simulação DOM. Não equivale a teste em hardware Android/iPhone, Safari ou Firefox.

| Largura CSS | Antes e depois com texto padrão | Revisão |
| ---: | --- | --- |
| 320 | Sem rolagem horizontal global | Hero, geometria ao rolar e ampliação adicional. |
| 360 | Sem rolagem horizontal global | Captura do hero e geometria ao rolar. |
| 375 | Sem rolagem horizontal global | Mesmo procedimento. |
| 390 | Sem rolagem horizontal global | Prints por seção, menu, FAQ, formulário e teclado. |
| 412 | Sem rolagem horizontal global | Hero e geometria ao rolar. |
| 430 | Sem rolagem horizontal global | Mesmo procedimento. |
| 760 | Sem rolagem horizontal global | Limite do fluxo compacto. |
| 768 | Sem rolagem horizontal global | Tablet e menu compacto. |
| 960 | Sem rolagem horizontal global | Limite de composição de uma coluna. |
| 1024 | Sem rolagem horizontal global | Tablet largo. |
| 1280 | Sem rolagem horizontal global | Navegação desktop. |
| 1440 | Sem rolagem horizontal global | Prints por seção, narrativa sticky e sequência horizontal. |
| 1920 | Sem rolagem horizontal global | Container central e imagem principal. |

Nenhuma imagem quebrada foi observada nos estados medidos. Houve cancelamentos `ERR_ABORTED` de dois candidatos de imagens ao trocar largura/navegação; não foram erros permanentes e os estados seguintes tinham imagens completas. Nenhum erro de execução do app foi registrado na navegação normal final.

Paisagem 844 x 390 foi exercitada sem overflow; movimento reduzido removeu a classe de aprimoramento sticky e manteve o conteúdo no fluxo. O desktop normal manteve a narrativa existente. Foram capturados pontos representativos por seção em 390 e 1440px e heroes nas 13 larguras. As capturas não provam ausência de todo defeito em qualquer posição da animação.

Texto ampliado foi testado elevando a fonte raiz de 16 para 32px em 320, 390 e 1440px. Essa verificação não equivale a todos os modos de zoom do navegador. O overflow global e o recorte das opções motivaram as correções de grid descritas acima. Após os ajustes, as três larguras ficaram sem overflow global, e o formulário não apresentou recorte no reteste específico de 320 e 390px. Em 320px com fonte de 200%, as palavras do aviso de privacidade ficam bastante fragmentadas pelo espaço estreito: melhora futura de legibilidade, sem recorte comprovado. Evidências: `extra-browser-before.json`, `extra-browser-after.json` e `extra-form-clipping-final.json` em `docs/raio-x/evidencias/`.

Os pequenos inputs radio de 1px e checkbox de 18px não foram considerados automaticamente alvos de toque ruins: seus labels medidos e clicáveis têm área ampliada. Permanecem abaixo dos 44px solicitados a marca do header, links da navegação desktop e alguns telefones desktop; ver seção 5.

### Lighthouse e acessibilidade automatizada

| Perfil | Performance antes | Depois | Acessibilidade antes/depois | Boas práticas antes/depois | SEO antes/depois | LCP antes/depois | CLS antes/depois |
| --- | ---: | ---: | --- | --- | --- | --- | --- |
| Mobile | 96 | 98 | 100 / 100 | 100 / 100 | 100 / 100 | 2,12s / 2,27s | 0 / 0 |
| Desktop | 80 | 94 | 97 / 97 | 100 / 100 | 100 / 100 | 3,59s / 1,67s | 0 / 0 |

Essas são amostras de laboratório no computador local, com presets mobile/desktop do Lighthouse, sem dados de usuários reais e sem medir a latência da hospedagem. Houve outros ensaios depois da otimização; a tabela usa os arquivos `lighthouse-final-*`. A variação do LCP mobile não indica melhoria de LCP nesse perfil; o source mobile foi preservado. Os pequenos ajustes CSS posteriores para fonte ampliada foram retestados especificamente e não mudam a composição padrão medida. Não interpretar nota 100 como certificado de acessibilidade ou SEO.

O axe apontou regiões duplicadas e conteúdo fora de landmarks, corrigidos sem alterar a apresentação. No reteste, a home mobile não teve violações detectadas; a home desktop ainda apresentou `color-contrast` em etapas esmaecidas da narrativa. A política, após fontes e animação de entrada estabilizarem, não teve violações detectadas nas duas inspeções. Permaneceram itens `incomplete`, que exigem avaliação manual, inclusive contraste sobre gradiente e agrupamento das redes. Iframes externos foram excluídos da varredura axe; seu conteúdo não foi certificado.

Relatórios completos de laboratório e logs estão em `artifacts/raio-x/`, incluindo HTML e JSON do Lighthouse, scripts de QA e capturas. As evidências selecionadas estão em `docs/raio-x/`.

### SEO, segurança e privacidade

- Home e política têm títulos e descrições próprios, canonical, Open Graph, Twitter, favicons, `lang="pt-BR"` e dados estruturados de Person, WebSite e WebPage.
- `robots.txt` e `sitemap.xml` são gerados no build. Os metadados mantêm o domínio Sites atual. Não inventei domínio definitivo nem endereço adicional.
- Fontes locais, imagens dimensionadas, fotos Sobre com lazy loading e hero com prioridade alta.
- A busca de padrões de credenciais no código e em 30 commits não identificou segredos reais; fixtures e placeholders foram distinguidos de credenciais. Isso não é prova de ausência de todo tipo de segredo.
- Links externos revisados têm `rel="noopener noreferrer"`. Não há `dangerouslySetInnerHTML` no fluxo do formulário.
- Não foram encontrados analytics, pixels, armazenamento de respostas em `localStorage` ou logs de respostas. Não foi adicionado rastreamento, gerenciador de tags ou banner de cookies.
- O código do receptor exige configuração explícita e mantém dados sensíveis fora do frontend. O formulário tem consentimento e política; isso descreve implementação técnica, não conformidade jurídica integral.
- Metadados da hospedagem consultados em 15/12/2026: Site ativo, versão publicada 27, público `custom`, sem domínio personalizado associado. As mudanças desta branch não estão publicadas. Cabeçalhos HTTPS, CSP, HSTS, cache e tratamento de 404 da entrega final ainda precisam ser verificados na hospedagem após uma publicação autorizada.

## 5. Problemas encontrados e não resolvidos

### Crítico operacional para lançar o formulário

**Recebimento inexistente na configuração atual.** Onde: `.env.example`, `src/contact-form-config.ts`, `server/CONTACT-INTEGRATION.md`. Importa porque preencher a interface não entrega uma solicitação à profissional. Resolver escolhendo um destino autorizado, hospedando receptor HTTPS separado, configurando os segredos somente no servidor, definindo acesso/retenção e comprovando um envio ponta a ponta. Não habilitar o botão apenas para parecer funcional.

### Importantes

1. **Contraste durante animações desktop.** Onde: `OpeningNarrative.tsx`, `ClinicalJourney.tsx` e CSS dos painéis. Lighthouse acusa palavras em opacidade reduzida no manifesto; axe também identifica etapas do processo em estado esmaecido, com razões aproximadas de 2,2 a 2,33:1 em alguns nós. Importa para leitura. A solução exige rever os estados de opacidade e os momentos em que a informação é apresentada, usando a paleta existente e preservando os movimentos. Não foi aplicada mudança ampla de visual para elevar uma nota.
2. **404 sem tratamento próprio.** Onde: seleção de rota em `src/App.tsx`. Qualquer caminho que não corresponda à política vira home. Importa para navegação e soft 404 em hosts com fallback SPA. Resolver com rota/página técnica de erro e resposta HTTP 404 real no host; testar a configuração da plataforma escolhida. Não alterei roteamento ou inventei uma nova página institucional nesta revisão.
3. **E-mail incompleto.** Onde: `src/contacts.ts`. `contato@psigeanecrozeta` não tem domínio completo confirmado e não gera link de envio. Importa porque pode sugerir um canal utilizável. A responsável deve fornecer o endereço completo ou decidir retirar o texto; nenhum domínio foi deduzido.
4. **Validação de dados e conteúdo profissional.** Onde: `contacts.ts`, `content.ts`, `Hero.tsx`, `ClinicalJourney.tsx`, `Feedbacks.tsx`. Confirmar endereço e horários já presentes no código; o Facebook consultado menciona Florianópolis no título, enquanto o site usa Lauro Müller. A resposta HTTP do Maps não comprova o local correto. Validar também CRP, formação e tempo de atuação: hero diz cerca de 30 anos e Sobre diz mais de 30 anos, com graduação em 1996. A formulação sobre diagnóstico e plano na primeira sessão depende de validação clínica.
5. **Depoimentos e revisão editorial.** Onde: `Feedbacks.tsx`. Os nove relatos foram fornecidos pelo usuário e mantidos integralmente. Há grafias como `Automatico`, `terapêuta`, `Equilibro`, `saude`, `medicos`, `sindrome`, `Otima`, espaço antes de ponto e a frase incompleta `o atendimento on-line me flexibilidade`. Há referências a resultados rápidos e cura. Não reescrevi falas atribuídas a pessoas: solicitar revisão profissional, decisão editorial e comprovação de autorização para exibir nomes e relatos.
6. **Operação com menores e dados de saúde.** Onde: schema, política e receptor. A idade aceita 1 a 120 e há texto livre potencialmente sensível. A política orienta mediação por responsáveis, mas não há verificação desse fluxo. Definir processo, destinatários e retenção antes de habilitar coleta, com a responsável pelo atendimento.
7. **Links não certificados.** LinkedIn impediu automação; Doctoralia e Lattes não responderam na conexão de teste. Conferir manualmente, sem concluir por esses resultados que os links estão quebrados.

### Melhorias e limites técnicos

- **Alvos de interação menores que 44px.** Marca: aproximadamente 31px de altura em 390px e 37px no desktop; navegação desktop: 42px; alguns telefones desktop: 32px. Botões principais, radios por label e telefones mobile têm áreas maiores. Ampliar áreas clicáveis preservando alinhamento e validar visualmente.
- **CSS legado e dados sem consumidores.** `styles.css` mantém regras de seções antigas; `content.ts` exporta `services`, `attendanceModes` e `faqs` sem consumidores atuais; `Artwork.tsx` tem variantes sem uso além de `contact`. Há várias folhas CSS importadas com dependência de cascata. Não remover por busca textual: fazer revisão dedicada com matriz visual e cobertura de estados. O `clamp` repetido em dois componentes é trivial e não justificou nova abstração.
- **Pré-render e ano do rodapé.** O ano é calculado no render. Fazer novo build na virada do ano para evitar HTML estático desatualizado e eventual diferença na hidratação.
- **Receptor em múltiplas instâncias.** Rate limiting e idempotência ficam em memória. O adaptador usa o IP do socket; atrás de proxy pode agrupar visitantes. Exige rate limiting confiável no edge e persistência compartilhada se a operação tiver múltiplas instâncias. Não confiar automaticamente em cabeçalhos encaminhados por qualquer cliente.
- **Reprodução dos geradores de imagens.** Usam Sharp em diretório externo, com `GEANE_IMAGE_TOOLS` configurável. O build normal usa imagens já geradas e não depende de Sharp; documentar e provisionar a ferramenta ao regenerar imagens em outro computador.
- **Publicação e infraestrutura.** Nenhum domínio personalizado está associado. Acesso privado impede lançamento público e indexação efetiva. Configurar DNS, domínio, HTTPS, cache e cabeçalhos só após decisão de hospedagem e autorização.
- **Cobertura de QA.** Não foram realizados testes em celular físico, leitores de tela, Safari ou Firefox, nem auditoria jurídica/clínica. Falta teste de entrega real do formulário. Itens axe `incomplete` não foram convertidos em aprovação automática.

## 6. Lista de pendências

### Dependem de você ou da responsável pelo site

- [ ] Definir se o lançamento será público ou continuará restrito e autorizar eventual publicação.
- [ ] Escolher o domínio definitivo, caso deseje um domínio próprio.
- [ ] Informar o e-mail completo ou decidir pela retirada do texto incompleto.
- [ ] Confirmar endereço, horários, CRP, formação, tempo de atuação e redes atuais, inclusive a diferença de cidade no Facebook.
- [ ] Validar a descrição de diagnóstico/plano na primeira sessão e demais informações clínicas.
- [ ] Revisar a exibição dos depoimentos, nomes, autorização de uso, alegações e possíveis ajustes editoriais nas citações.
- [ ] Escolher destino e fornecedores do formulário, responsáveis por acesso, retenção, exclusão e processo para menores.
- [ ] Decidir futuramente sobre o material preservado em quarentena.

### Técnicas para o agente resolver depois

- [ ] Configurar o receptor HTTPS autorizado e seus segredos exclusivamente no servidor.
- [ ] Implementar o fluxo operacional de menores aprovado e proteção adequada contra abuso no ambiente escolhido.
- [ ] Comprovar entrega real ponta a ponta e revisar a política de acordo com fornecedores efetivos.
- [ ] Tratar página e status HTTP 404 na aplicação/hospedagem, sem redirecionar toda URL para home.
- [ ] Ajustar contraste dos estados animados e retestar teclado/movimento reduzido sem redesenhar a narrativa.
- [ ] Ampliar as áreas de interação abaixo de 44px e validar os alinhamentos.
- [ ] Revisar os itens axe `incomplete` manualmente, inclusive agrupamento das redes e contraste sobre gradiente.
- [ ] Testar em Android, iPhone/Safari, Firefox e leitor de tela.
- [ ] Conferir manualmente LinkedIn, Doctoralia e Lattes.
- [ ] Após autorização de deploy, verificar acesso, HTTPS, cabeçalhos, cache, reload de rota e 404 no host real.
- [ ] Se mudar domínio, atualizar `src/seo.ts`, canonical, sitemap, robots e compartilhamento.

### Melhorias recomendadas, não urgentes

- [ ] Revisar CSS legado e exports órfãos em trabalho separado, com comparações visuais.
- [ ] Avaliar derivados antigos e geradores como conjunto antes de mover outros assets.
- [ ] Adicionar os checks ao CI do repositório de publicação quando esse fluxo estiver definido.
- [ ] Automatizar nova revisão de conteúdo e build no início do ano.
- [ ] Registrar métricas de produção com dados de usuários somente se houver decisão explícita sobre ferramenta e privacidade; nenhum analytics é necessário para publicar este site.

## 7. Como rodar e publicar

1. Instale ou disponibilize Node 22.18+ e npm no PATH. Em PowerShell, use `npm.cmd` se `npm.ps1` estiver bloqueado.
2. Abra o terminal na raiz do projeto e execute `npm ci`.
3. Execute `npm run dev`. O padrão é `http://127.0.0.1:5173`; o endereço só funciona no computador com o servidor ativo.
4. Para validar, execute `npm run check`, `npm run lint`, `npm test` e `npm run build`.
5. Execute `npm run preview` e abra o endereço mostrado pelo terminal. A saída publicável é `dist/`, não a raiz do projeto.
6. Para o formulário, primeiro siga `server/CONTACT-INTEGRATION.md`, hospede e configure o receptor autorizado. Depois informe apenas sua URL pública em `VITE_CONTACT_FORM_ENDPOINT` e faça novo build. `.env.example` mantém o valor vazio por segurança; nunca coloque segredos em variáveis `VITE_*`.
7. Com autorização de publicação e pendências aceitas/resolvidas, use o fluxo do Sites associado em `.openai/hosting.json`, preservando o público escolhido, e verifique o resultado do deploy. Em outro host, configure o diretório `dist`, a política de privacidade e 404 reais.
8. No painel da hospedagem, revisar domínio/DNS, HTTPS, público de acesso, cache, cabeçalhos e disponibilidade do receptor. A hospedagem estática atual não executa `server/contact-server.mjs`.

Para restaurar o estado anterior, mantenha esta branch e crie outra a partir de `ac00349`, por exemplo `git switch -c restauracao-geane ac00349`. Isso não exige apagar o trabalho de revisão. Material de quarentena pode ser copiado de volta conforme o inventário.

## 8. Prints antes e depois

Os prints usam os mesmos pontos de referência. As animações podem estar em momentos ligeiramente diferentes entre capturas. O WebP desktop tem prova adicional de igualdade de pixels; os prints não substituem essa verificação.

### Hero desktop, 1440px

Antes:

![Hero desktop antes](./docs/raio-x/prints/before-home-1440.png)

Depois:

![Hero desktop depois](./docs/raio-x/prints/after-home-1440.png)

### Hero mobile, 390px

Antes:

![Hero mobile antes](./docs/raio-x/prints/before-home-390.png)

Depois:

![Hero mobile depois](./docs/raio-x/prints/after-home-390.png)

### Sobre, formulário e narrativa

| Ponto | Antes | Depois |
| --- | --- | --- |
| Sobre desktop | [Print](./docs/raio-x/prints/before-sobre-1440.png) | [Print](./docs/raio-x/prints/after-sobre-1440.png) |
| Sobre mobile | [Print](./docs/raio-x/prints/before-sobre-390.png) | [Print](./docs/raio-x/prints/after-sobre-390.png) |
| Formulário mobile | [Print](./docs/raio-x/prints/before-contato-390.png) | [Print](./docs/raio-x/prints/after-contato-390.png) |
| Processo desktop | [Print](./docs/raio-x/prints/before-processo-1440.png) | [Print](./docs/raio-x/prints/after-processo-1440.png) |

Outras capturas ficam em `artifacts/raio-x/before/`, `after/`, `fullpage-final/` e nos testes de fonte ampliada. A captura final longa foi feita nas 13 larguras, totalizando 19.712.214 bytes de PNGs, sem imagens locais quebradas, erro JS ou requisição local falha. Requisições externas foram bloqueadas somente nesse ensaio final de capturas; a aparência do mapa nessas imagens não comprova seu funcionamento, que teve verificação separada. A narrativa sticky é dependente da posição de scroll, portanto uma captura longa representa somente o estado daquele instante.
