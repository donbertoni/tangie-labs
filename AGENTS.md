# Tangie Labs — instruções para agentes

Este repositório centraliza decisões e a configuração compartilhada Devin ↔ Hermes. Em `main`, a base do repositório era documental (README); não há stack executável nem manifesto de build/test nesta branch-base. O histórico de outras branches não define o estado de `main`.

- Leia primeiro [DECISIONS.md](docs/governance/DECISIONS.md) (P0, fontes, relatórios e escopo por vertical). Separe decisões de hipóteses e observações datadas.
- Use [hermes-setup/](hermes-setup/README.md) para configurar o Hermes e [o prompt de bootstrap](hermes-setup/HERMES_BOOTSTRAP_PROMPT.md) para sincronizar os cinco repositórios.
- Amaro consolida decisões e resolve coordenação; Poatan revisa segurança; Dr. Doolittle revisa regulação, contratos e privacidade; João decide sobre exposição de dados, lançamento e gasto. Regras de produto e execução local ficam no `AGENTS.md` do respectivo repo.
- Para mudanças documentais: `git status --short`, `git diff --check` e `wc -m hermes-setup/memories/{MEMORY,USER}.md`; valide os YAMLs e os nomes das skills antes de abrir PR.
- Não versione segredos, extratos, contratos assinados, dados pessoais, credenciais nem cópias de anexos restritos sem avaliação de acesso. Não faça push direto à branch padrão.
