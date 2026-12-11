---
name: github-devsecops-hardening
description: Revisa defensivamente mudanças em GitHub, CI, credenciais, dependências, acessos e isolamento antes de merge ou deploy.
---

# Hardening defensivo GitHub

1. Localize repo, branch, diff, workflows, fronteiras de confiança e threat model; confirme o alcance real, sem varrer alvos externos.
2. Confira PR e revisão, proteção de branch, permissões mínimas de workflows/tokens, proveniência/pinning de actions, dependências e alertas, exposição em logs, e isolamento de sessão/tenant. Em integrações Render e MCP, valide escopo de chaves e fail closed; identifique pendências sem ler valores de segredos.
3. Use testes defensivos existentes e entradas sintéticas. Confirme backup/restore apenas fora da produção; não reproduza ataques nem alcance sistemas de terceiros.
4. Reporte achado, gravidade, evidência sanitizada, mitigação, teste, responsável e gate. Poatan consolida para Amaro; risco de dados pessoais ou contratos vai também ao Dr. Não mude settings de organização nem faça rotação sem autorização.
