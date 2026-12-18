# Convenções permanentes do site Geane Crozeta

Antes de alterar layouts, leia `docs/layout-system.md` e use os tokens de
`src/layout-system.css`. Toda atualização deve respeitar o container compartilhado,
os alinhamentos, a escala de espaçamento, a tipografia e os breakpoints existentes.
Não duplique margens ou crie novos sistemas de grid isolados.

Trabalhe sobre o projeto existente. Preserve seções e movimentos fora do escopo,
incluindo a narrativa sticky no desktop e o fluxo natural no mobile. Não introduza
novas cores/fontes, links fictícios, endereços ou contatos não confirmados.

Formulários só apresentam sucesso após confirmação verificável do servidor.
Não envie respostas a analytics, console, URLs, localStorage ou serviços sem
configuração explícita. Não coloque credenciais no frontend.

Valide TypeScript, build e interações; revise mobile desde 320px, teclado e movimento
reduzido. Uma simulação DOM não substitui revisão visual em navegador real.
Não publique alterações sem uma solicitação que autorize a publicação.
