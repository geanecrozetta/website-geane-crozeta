# Recebimento do formulário de contato

O site atual é estático (Vite/Sites) e não possui um receptor contratado ou destino de encaminhamento confirmado. A interface e o receptor estão preparados, mas **o envio permanece indisponível por padrão**. O código nunca cria um sucesso local ou envia as respostas pelo WhatsApp, por parâmetros de URL, por analytics ou para um e-mail inventado.

## Antes de ativar

1. Confirmar com a responsável a finalidade de primeiro contato, os dados estritamente necessários, o tratamento de dados de menores, o fornecedor receptor, as pessoas autorizadas, a conservação/exclusão e eventuais transferências internacionais. Atualizar a política pública com as condições efetivamente aprovadas. O consentimento específico exibido não substitui essa definição operacional.
2. Disponibilizar um receptor HTTPS controlado/aprovado. Ele deve gravar a solicitação de forma durável e protegida, com controle de acesso e criptografia adequados, **antes** de responder ao encaminhamento. Não registrar respostas ou credenciais em logs, traces, observabilidade ou ferramentas de análise. Configurar limitação de tentativas também no proxy/edge.
3. Configurar as variáveis privadas de `contact.env.example` somente no gerenciador de segredos do servidor. Usar token aleatório, rotação e permissões restritas; o frontend recebe apenas o endereço público da API.
4. Após validar fornecedor, retenção, fluxos de menores e política, definir `CONTACT_PRIVACY_APPROVED=true`. O receptor retorna 503 enquanto essa configuração estiver pendente.
5. Montar `createContactHandler` na infraestrutura de backend escolhida ou executar o adaptador Node 24 atrás de um proxy HTTPS na mesma origem, encaminhando **apenas** `/api/contact` ao processo local. O build `dist/` não executa esse backend. Não mudar o site para acesso público como parte desta configuração.
6. Definir `VITE_CONTACT_FORM_ENDPOINT=/api/contact` no build somente depois que o receptor estiver pronto. HTTPS externo também é aceito, com CORS para a origem exata configurada. Um destino HTTP, com credenciais na URL, query string ou fragmento é recusado pela interface.

## Contrato de encaminhamento

O handler recebe POST JSON, valida novamente todos os campos (mesma validação do navegador), verifica versão da política/consentimento, honeypot, tempo mínimo de preenchimento, limite de 24 KB e até cinco tentativas por origem de conexão em dez minutos. Outros métodos/origens e formatos são recusados.

O handler envia ao receptor aprovado, por POST HTTPS:

```json
{
  "requestId": "UUID da solicitação",
  "receivedAt": "data ISO do recebimento",
  "submission": { "name": "…", "age": 30, "city": "…", "recipient": "…", "reason": "…", "experience": "…", "attendance": "…", "phone": "DDD e número", "source": "…", "sourceOther": "…", "consent": true },
  "consent": { "accepted": true, "policyVersion": "2026-12-14", "purpose": "first-contact-and-reply" }
}
```

Cabeçalhos privados: `Authorization: Bearer <CONTACT_DELIVERY_TOKEN>` e `Idempotency-Key: <requestId>`. O receptor deve honrar a idempotência para impedir duplicações após timeout/repetição. Deve responder HTTP 2xx, JSON `{"received":true,"receiptId":"identificador-seguro"}` **somente após confirmar o recebimento durável**. O identificador admite 8–100 caracteres alfanuméricos, hífen e sublinhado, sem dados pessoais.

O navegador abre o modal e produz o som uma única vez somente se a API responder HTTP 2xx e `{"ok":true,"received":true,"receiptId":"…"}` válido. HTTP 200 genérico, HTML de fallback da hospedagem, falha no encaminhamento, timeout ou resposta sem recibo **não** produzem sucesso. Em caso de erro, os campos continuam apenas na memória da página para nova tentativa.

## Execução e limites

```sh
node --env-file=/caminho/privado/contact.env server/contact-server.mjs
node --test server/contact-handler.test.mjs
```

O adaptador escuta somente `127.0.0.1:8787`, não gera logs de requisições e não confia em `X-Forwarded-For`. O proxy HTTPS deve disponibilizar a rota na origem confirmada e proteger a infraestrutura. Atrás de um proxy, a limitação local poderá agrupar conexões do proxy; configure também limite confiável por cliente no edge. Em múltiplos processos/instâncias, substitua os mapas transitórios de tentativas e recibos por um serviço compartilhado com expiração. Esses mapas não armazenam respostas nem IP em claro; não são uma caixa de entrada ou prontuário.

Não há persistência local de respostas neste projeto, nem destino real configurado. Sem infraestrutura/receptor aprovados, não ativar o envio e não afirmar que solicitações foram recebidas.

Referência para a implementação do consentimento específico e do cuidado com dados de menores: [LGPD, arts. 11 e 14](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm). O texto descreve os mecanismos técnicos preparados e não certifica conformidade jurídica.
