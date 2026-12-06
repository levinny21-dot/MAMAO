# Mango — fila de trabalho compartilhada

Este arquivo é a fila comum entre ChatGPT e GitHub Copilot. Atualize o status somente depois de verificar o resultado no repositório.

## Regras de trabalho
- Leia primeiro `GPT_MANGO_CONTEXT.txt`.
- Confira o HEAD de `main` antes de editar.
- Não sobrescreva alterações recentes do outro assistente.
- Não invente IDs de itens, entidades, advancements ou quests existentes.
- Diferencie claramente **verificado**, **não verificado** e **pendente**.
- Não declare uma tarefa concluída só porque o arquivo foi editado; valide referências, traduções e estrutura.
- Toda alteração de gameplay deve respeitar as regras do contexto do projeto.

## Fila atual

### Correções e integridade
- [x] Criar contexto compartilhado e protocolo de colaboração.
- [x] Corrigir chaves duplicadas e antigas na tradução da jornada Vanilla.
- [x] Completar as traduções das tarefas de componentes da Mango Star.
- [ ] Atualizar `index.toml` com `packwiz refresh` na instância local e conferir o diff. Atenção: a auditoria atual encontrou 9 entradas obsoletas e 28 capítulos atuais ausentes.
- [ ] Após o usuário atualizar o índice, retomar a criação de capítulos para os mods restantes; não acrescentar novos arquivos de capítulo enquanto o índice estiver dessincronizado.
- [ ] Validar a sintaxe SNBT de todos os capítulos no jogo/FTB Quests.
- [ ] Verificar que cada quest e task possui chave de tradução única e correspondente.

### Progressão
- [ ] Expandir a jornada Vanilla com etapas intermediárias até a Elytra; não deixar saltos grandes sem orientação.
- [ ] Revisar a sequência Nether, Bastion, detritos ancestrais, Fortaleza, End e cidades do End.
- [ ] Validar todos os IDs de itens, entidades, dimensões e estruturas usados nas tarefas.
- [ ] Completar os capítulos dos mods que realmente possuem progressão relevante, mantendo um capítulo por mod.
- [x] Criar capítulo introdutório do PneumaticCraft com 7 quests encadeadas.
- [x] Criar capítulo introdutório do Ender IO com 7 quests encadeadas.
- [x] Criar capítulo introdutório do XNet com 5 quests encadeadas.
- [x] Criar capítulo introdutório do Integrated Dynamics com 7 quests encadeadas.
- [x] Criar capítulos separados para RFTools Builder (5 quests), RFTools Power (4 quests) e RFTools Utility (5 quests).
- [x] Criar capítulo de Extreme Reactors com 6 quests de reator e turbina.
- [x] Criar capítulo de Colossal Reactors com 6 quests de reator, processamento e turbina.
- [x] Criar capítulo de Nuclear Science com 7 quests de proteção, combustível, reator e geração.
- [x] Criar capítulo de Electrodynamics com 7 quests de materiais, compressão, energia, processamento e ferramentas.
- [x] Criar capítulo de Modular Routers com 6 quests de roteamento, módulos e upgrades.
- [x] Criar capítulo de Mob Grinding Utils com 7 quests de farms, experiência e geração de criaturas.
- [x] Criar capítulo de Bigger Reactors Revived com 7 quests de reator, turbina e trocador de calor.
- [x] Criar capítulo de Sophisticated Storage com 7 quests de armazenamento, upgrades e integração.
- [x] Criar capítulo de Storage Drawers com 6 quests de gavetas, upgrades e controle central.
- [x] Criar capítulo de Integrated Tunnels com 6 quests de interfaces, importação, exportação e simulação.
- [x] Fazer a Mango Star depender das 140 quests dos 27 capítulos de mods atuais, além dos cinco componentes, sem incluir Vanilla como requisito.
- [ ] Conferir em jogo se dependências entre capítulos funcionam no FTB Quests 1.21.1 / NeoForge.

### Auditoria final
- [ ] Sem IDs duplicados de quests, tasks ou rewards.
- [ ] Sem dependências apontando para quests inexistentes.
- [ ] Sem tarefas genéricas de checkmark.
- [ ] Sem capítulos/quests sem tradução PT-BR.
- [ ] Packwiz atualizado e instalação testada em instância limpa.

## Estado
A fila acima é um plano de trabalho. Os itens marcados como concluídos foram verificados no branch atual; os demais continuam pendentes.
