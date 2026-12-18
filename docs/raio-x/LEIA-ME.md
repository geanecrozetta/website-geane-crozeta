# Evidências do raio-X

Revisão local de 15/12/2026. Consulte o [relatório principal](../../RELATORIO-RAIO-X.md).

- [Resultados de Lighthouse e navegador](./evidencias/resultados.json).
- [Verificação final dos assets, rotas e acessibilidade](./evidencias/final-smoke.json).
- [Capturas finais nas 13 larguras, resumo](./evidencias/fullpage-final-summary.json).
- [Formulário, antes](./evidencias/contact-browser-before.json) e [depois](./evidencias/contact-browser-after.json).
- [Fonte ampliada, antes](./evidencias/extra-browser-before.json) e [depois](./evidencias/extra-browser-after.json).
- [Reteste do aviso de privacidade em 320 e 390px](./evidencias/extra-form-clipping-final.json).
- [Inspeção estabilizada da política](./evidencias/privacy-axe.json).
- [Igualdade de pixels do hero](./evidencias/hero-desktop-lossless-proof.json).
- [Links externos e âncoras](./evidencias/links.md).
- [Build final](./evidencias/build-final.log), [TypeScript](./evidencias/typescript-final.log), [lint](./evidencias/lint-final.log) e [17 testes](./evidencias/tests-final.log).

Os prints principais foram preservados em `prints/`. Os HTML/JSON completos do
Lighthouse, scripts locais de QA e as 13 capturas longas estão em
`artifacts/raio-x/`, ignorados pelo Git. Essa pasta não participa do build.
As ferramentas de browser/Lighthouse/Sharp ficam fora das dependências do app.
Os caminhos absolutos dos scripts de QA correspondem ao computador desta revisão;
em outra máquina, precisam ser ajustados e as ferramentas provisionadas.

Nenhuma mensagem foi enviada pelo WhatsApp e nenhum formulário real foi entregue.
Os POST dos testes foram interceptados localmente. Nenhuma alteração foi publicada.
