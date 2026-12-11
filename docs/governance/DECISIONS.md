# Tangie Labs — registro de decisões

Base de evidência: pedido de João, memória compartilhada (`gomos/index.md`, `org/tangie-labs.md`, `MEMORY.md`, `files/overnight-scans/2026-12-11.json`) e código/README nas branches padrão, corte de 11/12/2026. Os anexos oficiais listados abaixo responderam HTTP 401 na coleta e não foram copiados. O consolidado indicado na memória não estava disponível no caminho local registrado. Não atribua às minutas ou ao relatório jurídico cláusulas além do que os resumos sustentam. Valide interpretação, vigência e jurisdição nas fontes primárias antes de publicar, vender ou ativar um fluxo regulado.

## Holding

### HOLD-01 · Ordem de investimento
- **Decisão vigente:** Handa LATAM → Horus 360 → Omni Research Engine → USDtoPIX, nesta ordem, com gates próprios. Ver [consolidado](#holding-e-controles).
- **Motivo/Restrição:** testagem comercial e regulatória antes de escalar execução e consumo de cota.
- **O que não fazer:** tratar prioridade ou um protótipo como autorização para lançamento ou investimento.

### HOLD-02 · Hierarquia e continuidade
- **Decisão vigente:** João é o decisor humano; Digital CEO: Amaro (N1) administra e reporta; Security: Poatan e Jurídico: Dr. Doolittle (N2) revisam transversalmente; Handa LATAM, USDtoPIX, Omni Research Engine e Tangie/Horus são frentes de produto (N3). O pacote instala os seis perfis solicitados; Amaro encaminha Horus com o escopo criativo Tangie (humor cítrico, growth orgânico e PLG), sem criar um sétimo perfil. Amaro centraliza conhecimento, redistribui para os especialistas e, quando necessário, prepara um `context.md` enxuto e avisa João.
- **Motivo/Restrição:** manter identidade e responsabilidade entre Devin e Hermes sem depender de threads longas. A lista resumida da memória tem contagem divergente do organograma; os seis instaláveis seguem os nomes expressos no pedido.
- **O que não fazer:** promover subagente a decisor, contornar revisão transversal ou conceder acesso irrestrito ao PC/MCPs por causa do organograma.

### HOLD-03 · Cadência de operação (BRT)
- **Decisão vigente:** 03h varredura de mercado/regulação Amaro + Dr.; 04h check Handa (agentes, leads, qualidade e melhorias); 09h e 21h cota + Poatan no chat e iMessage (a manhã consolida 03h/04h); 10h17 pesquisa leve em rodízio de nicho, concorrentes e upgrades.
- **Motivo/Restrição:** manter cobertura com uso parcimonioso da cota semanal; a cadência documentada não instala cron nem canais por si só.
- **O que não fazer:** duplicar disparos Devin/Hermes, presumir que cron executou ou reportar métricas de leads sem acesso a elas.

### HOLD-04 · Token Treasury e DevSecOps (P0)
- **Decisão vigente:** Hermes local como continuidade quando a cota do Devin apertar; piloto no Handa CRM e replicação após validação. O [plano mestre](#holding-e-controles) descreve roteamento em quatro tiers; os templates separam raciocínio de compressão/auxiliares com OpenRouter gratuito e contexto ≥65.536, sem fallback pago autorizado. Segredos compartilhados GitHub/Render no cofre organizacional; Poatan acompanha falhas e mantém pendências do threat model e de acesso Render. Confirme preço, contexto e parâmetros antes de ativar modelos.
- **Motivo/Restrição:** preservar cota semanal e limitar exposição. Dados pessoais, contratos e RH ficam fora do roteamento cloud gratuito; qualquer exceção depende de avaliação jurídica, minimização, controles técnicos e Zero Data Retention (ZDR) comprovado quando aplicável.
- **O que não fazer:** enviar prontuários, bases, credenciais ou contexto bruto para resumir em modelo remoto; colocar chaves no Git/log/cliente; inventar os quatro tiers do documento inacessível ou assumir que um perfil local isola o sistema operacional.

### HOLD-05 · Contratos e titularidade (P0)
- **Decisão vigente:** IP Assignment e NDA com sócios/devs antes de pilotos pagos; usar Minuta 1 (privacidade/DPA e segregação Token Treasury) e Minuta 2 (piloto B2B, SLA, limitação de responsabilidade e anexos Handa/Horus), revisadas pelo Dr.
- **Motivo/Restrição:** cadeia de titularidade, confidencialidade, LGPD e responsabilidade contratual são pré-condições do piloto.
- **O que não fazer:** publicar, contratar ou vender com minuta presumida assinada, sem cadeia de IP ou sem revisão de fluxo de dados e subprocessadores.

## USDToPIX

### USD-01 · Gate 1: software, não PSAV própria (P0)
- **Decisão vigente:** USDtoPIX é nome de trabalho; explorar software/checkout hospedado com CaaS regulado. RFI comercial-jurídica de 10 perguntas a Foxbit Business/Infra, Transfero e Avenia (três P1 entre nove parceiros estudados). Confirmar contraparte, licenças e papéis no fluxo de fundos; BCB 520/589 são os marcos citados no resumo.
- **Motivo/Restrição:** intermediação/guarda podem caracterizar atividade regulada independentemente do rótulo CaaS; varredura cita ajuste até 2027 (sinal a verificar no BCB, não prazo jurídico validado).
- **O que não fazer:** receber, guardar ou intermediar valores/ativos em nome próprio; assumir que licença de terceiro automaticamente cobre a operação; avançar sem Gate 1.

### USD-02 · Marca e Argentina (P0)
- **Decisão vigente:** escolher novo nome comercial sem a marca Pix antes do INPI; manter `donbertoni/USDtoPix.com.br` como identificador existente, não como marca licenciada. Não captar ativamente na Argentina sem validar enquadramento e habilitação PSAV perante CNV (RG 1058/2025 no resumo).
- **Motivo/Restrição:** marca Pix é do BCB; regras locais seguem atividade e praça.
- **O que não fazer:** presumir registro, titularidade ou permissão de uso de Pix, ou extrapolar autorização brasileira para outro país.

### USD-03 · Forecast B2C e corte de campo
- **Decisão vigente:** conservar como hipótese de 36 meses do cenário-base: CAC R$ 4,46; LTV:CAC 2,69×; GMV R$ 7,72 mi; operação positiva a partir do ano 2; corte de rua em 24 ativações/turno.
- **Motivo/Restrição:** benchmarks do [estudo CaaS/forecast](#usdtopix), não resultados realizados; validação depende do gate regulatório e de dados de campo.
- **O que não fazer:** tratar GMV como receita, prometer margem/retorno ou escalar aquisição de rua abaixo do corte sem revalidar premissas.

## Omni Research Engine

### OMNI-01 · B2B CNPI e auditoria (P0)
- **Decisão vigente:** pilotos somente B2B de apoio ao analista CNPI: trilha verificável por cinco anos, fontes/evidências e revisão e assinatura humanas sob CVM 20. A varredura aponta sinais APIMEC/CVM sobre IA sem substituírem a norma primária.
- **Motivo/Restrição:** responsabilidade pessoal do analista; IA auxilia, não assina pesquisa. Fundos, family offices e investidores autônomos descrevem a visão do produto, não público liberado para piloto.
- **O que não fazer:** distribuir recomendação autônoma ao varejo, emitir relatório sem responsável ou confundir geração de rascunho com assinatura.

### OMNI-02 · Dados e validação comercial
- **Decisão vigente:** substituir Yahoo Finance e dados simulados por fontes licenciadas para uso comercial antes de vender; preservar origem, timestamp e sinalização de indisponibilidade/atraso. Validar com 15 entrevistas e três pilotos pagos ≥ R$ 1.500/mês, sem código novo para essa etapa.
- **Motivo/Restrição:** o MVP atual usa Yahoo Finance com fallbacks gratuitos, sem síntese de cotação na ausência de dados; disponibilidade técnica não concede direito de redistribuição.
- **O que não fazer:** usar feeds sem direitos comerciais em piloto, mascarar lacunas ou construir antes de validar a tese B2B.

## Horus 360

### HORUS-01 · Mercado e piloto
- **Decisão vigente:** Go para serviço local assistido em Florianópolis; 15 conversas de descoberta, três pilotos e pelo menos dois pagando ≥ R$ 490/mês. Tangie Labs é cliente zero. Módulos podem compor ofertas menores; UX impecável é requisito.
- **Motivo/Restrição:** comprovar adoção, entrega assistida e disposição a pagar.
- **O que não fazer:** lançar SaaS puro (No-Go) ou apresentar meta de piloto como tração realizada.

### HORUS-02 · Arquitetura e oito gomos
- **Decisão vigente:** MVP de 2 semanas (10 dias úteis no desenho v1.1), fluxos/escopo antes do código; arquitetura PostgreSQL e Token Treasury/Hermes. Oito gomos desde o início, catálogo de 41 módulos: (1) Estratégia e Diretoria; (2) Marketing e Growth (referral); (3) Comercial e RevOps (CRM, SDR/BDR e funil); (4) Cliente e Sucesso (loyalty, atendimento, NPS, churn); (5) Produto e Operações (entregas, SLA, automações, fornecedores); (6) Financeiro e Controladoria (caixa, DRE, cobrança); (7) Pessoas e Cultura (vagas, onboarding, metas); (8) Jurídico e Compliance (contratos, LGPD, marcas e auditoria).
- **Motivo/Restrição:** visão 360 unificada; Marco 1 entrega fundação, navegação e revisão, não 41 fluxos operacionais. Adaptador de chat usa OpenRouter no marco; Hermes runtime ainda não provisionado.
- **O que não fazer:** remover gomos, equiparar catálogo a automações completas ou anunciar prazo de desenho como entrega confirmada.

### HORUS-03 · Dados de RH e landing (P0)
- **Decisão vigente:** revisão humana obrigatória para entregas de RH (LGPD art. 20 e risco trabalhista), com autorização e auditoria. Marca Horus 360 por Tangie Labs, logo Black & White, CTA “Diagnóstico Grátis”, módulo RH & Equipe e simulador. Antes de publicar, remover depoimentos/valores ilustrativos e incluir política de privacidade e aviso de revisão humana em RH.
- **Motivo/Restrição:** direitos dos titulares, proteção contra decisões automáticas e claims sem evidência. A prévia é somente leitura, sem dados operacionais; manter isolamento de tenant.
- **O que não fazer:** automatizar atos de RH, enviar dados individuais ao roteador, usar CTA “Falar com especialista” como padrão ou publicar prova social fictícia.

## Handa LATAM

### HANDA-01 · Prospecção e janela The MLC
- **Decisão vigente:** foco inicial B2B em editoras/selos/catálogos LATAM, mantendo a pesquisa de artistas em ascensão. Meta: 20 leads Tier A + 10 editoras e três pilotos em 90 dias, antes da janela The MLC de abril/2027. Demonstrar auditoria prévia local (incluindo Brasil); estimativas de royalties são potenciais, não valores recuperados.
- **Motivo/Restrição:** o scan aponta janela de redistribuição por participação de mercado de royalties dos EUA não reivindicados desde jan/2021; ONE Publishing (15% reportados) e Songtrust (sem integração direta com ECAD/UBC segundo o fornecedor) são sinais de concorrência, não regras do produto.
- **O que não fazer:** desviar do piloto B2B para autosserviço em massa, inventar direitos ou garantir recuperação/prazos sem auditoria.

### HANDA-02 · SDR, contratos e vaga (P0)
- **Decisão vigente:** LIA (teste de legítimo interesse) e opt-out em SDR, com revisão antes do envio; Minutas 1/2, IP Assignment/NDA antes de piloto pago. Revisar descrição e operação da vaga Partner/Team Lead no LinkedIn pelo risco de vínculo CLT.
- **Motivo/Restrição:** minimização e direitos LGPD, risco de contratação e proteção de titularidade/IP musical.
- **O que não fazer:** disparo autônomo, ignorar oposição, coletar indiscriminadamente ou usar rótulo “partner” para disfarçar vínculo de emprego.

### HANDA-03 · CRM e limites do piloto Token Treasury
- **Decisão vigente:** evoluir o CRM existente sem reescrita. No check de 04h de 11/12/2026, o Render respondeu após cold start (~15 s), o cron GitHub atrasou/pulou rotinas e o token de agente não autorizava leitura de leads. Próximos passos **propostos, não aprovados/implementados por este registro**: resumo autenticado somente leitura (`GET /api/agent/summary`, métricas agregadas), trigger mais confiável, cotas de discovery com uma das duas vagas/dia para BR e plugar roteamento via interface `generate` onde hoje houver suporte (validar SDR e BDR separadamente).
- **Motivo/Restrição:** primeiro candidato a testar continuidade com menor superfície de mudança; respeitar perfis, sessão, quota e dados pessoais.
- **O que não fazer:** reportar novos leads sem fonte autorizada, transformar credencial de agente em bypass para `GET /api/leads`, ativar cron em duplicidade ou mandar dados reais para provedor gratuito.

## Relatórios e artefatos oficiais

Links de referência (exigem acesso). Quando houver autorização para versionar cópias, o destino será `docs/reports/`; não há cópias neste lote.

### Holding e controles
- [Consolidado Go/No-Go](https://app.devin.ai/attachments/3f735673-bbf0-44a7-802e-55629e61d70f/tangie-labs-relatorio-consolidado-go-no-go.md)
- [Relatório jurídico e regulatório](https://app.devin.ai/attachments/a78e2d7d-a28c-4f3c-a039-8d23eab3cd2d/relatorio-juridico-regulatorio-tangie-labs.md)
- [Auditoria preventiva dos bots](https://app.devin.ai/attachments/4bef3c1b-6110-4506-90d6-cab1294ea92a/auditoria-preventiva-bots-tangie-labs.md)
- [Minuta 1 — Política de Privacidade + DPA](https://app.devin.ai/attachments/fb84ad35-3902-486a-9c61-e9603825112b/minuta-1-politica-privacidade-dpa-lgpd-tangie-labs.md)
- [Minuta 2 — Contrato de Piloto B2B](https://app.devin.ai/attachments/9cc2e572-f673-4cba-8498-7e35090f0eb8/minuta-2-contrato-piloto-pago-b2b-tangie-labs.md)
- [Plano Mestre Token Treasury e Hermes](https://app.devin.ai/attachments/57f28eb3-e61c-4da7-89ba-5c46ab7ec8ee/tangie-labs-token-treasury-hermes-plan.md)
- [Prévia de modelos de ameaças](https://app.devin.ai/attachments/565ce9ae-e5e7-4ae8-ab18-342f43d10156/modelo-de-ameacas-preview.md)

### USDToPIX
- [Validação CaaS e RFI](https://app.devin.ai/attachments/c0d2ce0f-d681-46cd-b749-146307ee142a/validacao-caas-e-rfi-usdtopix.md)
- [Go/No-Go inicial](https://app.devin.ai/attachments/ec64155b-9663-43a1-bc05-bdc72268fc75/relatorio-go-nogo-usdtopix.md)
- [Estudo CaaS e forecast B2C](https://app.devin.ai/attachments/33bcadc1-6b64-44ce-b1d6-0a6c7ec218b7/estudo-caas-forecast-b2c-usdtopix.md)

### Omni Research Engine
- [Go/No-Go de mercado](https://app.devin.ai/attachments/caa4cb17-c657-449a-b9a8-e0c14e726e6e/omni_pesquisa_mercado_go_no_go.md)

### Horus 360
- [Go/No-Go de mercado](https://app.devin.ai/attachments/cbf17a9d-fe4d-4020-9ef8-9fdc0710d312/tangie-go-no-go-mercado-concorrencia.md)
- [Arquitetura de fluxos e escopo v1.1](https://app.devin.ai/attachments/fb16bfe0-b647-4cae-9571-1c6ccb74291d/horus-360-mvp-arquitetura.md)
- [Landing page](https://app.devin.ai/attachments/c6697778-659e-460b-906c-a3f88e5f4e13/horus-landing.html)
- [Dashboard Tangerina (aprovado)](https://app.devin.ai/attachments/3948b8cc-0c52-4024-8a11-2cbe8a1ddded/horus-dashboard-tangerina.html)
- [Protótipo hexagonal](https://app.devin.ai/attachments/2079b695-484f-47b5-8a39-65fdcd974b5d/horus-dashboard-360.html)
- [GitHub oficial](https://github.com/donbertoni/horus-360) · [PR Marco 1](https://github.com/donbertoni/horus-360/pull/1) · [Prévia do PR](https://horus-360-pr-via--472t0l4o.preview.devinapps.com)

### Handa LATAM
- [Go/No-Go Handa LATAM](https://app.devin.ai/attachments/bd56c9cf-c0bb-4957-8cbd-d0656c33afa9/handa-latam-go-no-go.md)
- [The MLC — redistribuição](https://www.themlc.com/market-share) · [ONE Publishing](https://onerpm.com/onepublishing/) · [Songtrust no Brasil](https://help.songtrust.com/knowledge/can-i-use-songtrust-in-brazil)
