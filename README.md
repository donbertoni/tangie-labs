# Tangie Labs · Hospitality

Tangie Labs — soluções de IA para turismo e hotelaria. Landing page Tangie Hospitality.

Primeira landing page da vertical de turismo e hotelaria da Tangie Labs, voltada a pousadas independentes e gestoras de temporada em Florianópolis. Fase F0: comunicação, Raio-X e pedidos de diagnóstico; não é um produto de agentes já implementado.

## Desenvolvimento

Node.js 22 ou superior. Sem dependências de runtime ou instalação de pacotes.

```sh
npm run check
npm test
npm run build
npm start
```

Abra `http://localhost:3000`. `PORT` define uma porta alternativa. O servidor local só aceita leitura: formulário local retorna erro em vez de simular uma captura bem-sucedida.

## Publicação e leads

`netlify.toml` publica `dist/` após `npm run build`. O formulário HTML `diagnostico` usa **Netlify Forms** com honeypot e consentimento obrigatório. Ative a detecção de formulários no painel do site **antes de publicar**, se ela não estiver ativa. Os leads aparecem em **Forms → diagnostico** no painel do projeto Netlify. O provedor pode aplicar cotas/cobranças conforme o plano; esta aplicação não contrata um plano pago.

O formulário envia os contatos, negócio, segmento, cidade, desafio, plano e última simulação. Em falha de rede o texto é preservado e há opção de tentar novamente. Não há integração CRM, notificação por e-mail ou agendamento automático nesta entrega. O e-mail de contato é `contato@tangielabs.com.br`; sua caixa postal não é criada ou validada por este projeto. Não habilite captação comercial sem acompanhamento da fila no Netlify. Revise mensalmente os registros e exclua contatos com mais de 12 meses sem interação ou mediante solicitação, conforme a política.

Para configurar notificações futuras: **Forms → Form notifications**. O código não contém credenciais. As credenciais do provedor nunca devem ir para o navegador ou repositório.

## Calculadora

- Receita: unidades × dias × ocupação × diária.
- Comissão: receita × participação das OTAs × comissão.
- Potencial não captado: consultas únicas sem resposta × conversão hipotética × noites × diária, limitado às diárias livres.
- Cenário de reserva direta: economia de comissão ao migrar 10% da receita das OTAs, antes dos custos de aquisição e pagamento.

Comissão (custo) e potencial (receita) **não são somados**. O modelo não prevê disponibilidade por data. As hipóteses são editáveis; não são estatísticas, garantias ou lucro. Cálculos rodam localmente e só são enviados junto com o pedido de diagnóstico consentido.

## Marca e ativos

Paleta oficial: `#FF5500`, `#FF8800`, `#252B33`, `#4CAF50`, `#FFFFFF`, `#1A1E24`. Logotipo oficial fornecido por João, recortado apenas para remover a margem branca do arquivo original. Foto ilustrativa de praia: [Sean Oulashin / Unsplash](https://unsplash.com/photos/KMn4VEeEPR8), fornecida pelo CDN Unsplash; não representa uma pousada cliente ou necessariamente Florianópolis. Tipografia Manrope e DM Sans, distribuída sob SIL Open Font License, em arquivos locais. Os preços, nome da vertical e escopos são hipóteses do documento de negócio de dezembro de 2026; não há compra online ou garantia de retorno.

## Estrutura

- `public/`: HTML, CSS, JS e ativos locais.
- `scripts/`: build estático e servidor de leitura.
- `tests/`: cenários financeiros e limites de entrada.
- `.github/workflows/checks.yml`: validação de sintaxe, testes e build.
