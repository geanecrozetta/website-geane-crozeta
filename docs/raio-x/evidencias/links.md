# Conferencia de links e ancoras

15 de dezembro de 2026. Consultas publicas GET, seguindo redirecionamentos, sem autenticar, sem enviar mensagem WhatsApp e sem submeter formularios. Evidencias completas em `links.json`. Status HTTP nao confirma titularidade dos perfis nem exatidao dos dados profissionais.

| Destino configurado | Resultado | Limite da verificacao |
| --- | --- | --- |
| WhatsApp: contato | HTTP 200, redireciona de wa.me para api.whatsapp.com/send | Pagina Share on WhatsApp; nenhuma mensagem enviada. |
| WhatsApp: agendamento | HTTP 200, redireciona de wa.me para api.whatsapp.com/send | Texto de agendamento preservado no URL; nenhuma mensagem enviada. |
| WhatsApp: privacidade | HTTP 200, redireciona de wa.me para api.whatsapp.com/send | Texto de privacidade preservado no URL; nenhuma mensagem enviada. |
| Instagram | HTTP 200, URL configurado mantido | Titulo identifica Geane Crozeta e CRP 06/52713. Login pode limitar a leitura completa. |
| LinkedIn | HTTP 999 | Acesso bloqueado ou limitado na consulta automatizada. Perfil nao validado. |
| Doctoralia | Sem status HTTP, timeout de conexao HTTPS | Nao foi possivel confirmar nesta rede. Nao foi comprovado link quebrado. |
| Curriculo Lattes | Sem status HTTP, timeout de conexao HTTPS | Nao foi possivel confirmar nesta rede. Nao foi comprovado link quebrado. |
| Facebook | HTTP 200, redireciona para perfil Psicologa Geane Crozeta | Titulo menciona Florianopolis SC; endereco no site e Lauro Muller SC. Confirmar atualidade com a profissional. |
| Google Maps | HTTP 200 | Busca textual recebida; nao prova correspondencia com o consultorio. |
| Google Maps incorporado | HTTP 200, redireciona para /maps/embed | Busca textual recebida; nao prova correspondencia com o consultorio. |

Respostas de WhatsApp, Instagram e Facebook incluem referencias a protecao anti-bot nos scripts padrao. Como responderam HTTP 200 com titulo identificavel, essa ocorrencia isolada nao foi classificada como bloqueio efetivo.

## Links internos

- Verificados 24 hrefs unicos de ancoras nas duas paginas pre-renderizadas, incluindo o sumario da politica e os links da politica de volta a ancora da home.
- Nenhuma ancora sem ID de destino correspondente.
- Os destinos da navegacao em `src/content.ts` tambem existem como IDs no codigo: `#inicio`, `#sobre` e `#atendimentos`.
- E-mail continua sem endereco configurado e sem `mailto:` renderizado; o texto incompleto exibido permanece pendente de confirmacao.
- Validacao por IDs e HTML complementa os testes de navegador; nao demonstra por si so enquadramento visual depois da rolagem.
