# Mango — fila de trabalho compartilhada

Este arquivo é a fila comum entre ChatGPT, GitHub Copilot e Grok. Atualize o status somente depois de verificar o resultado no repositório.

## Regras de trabalho
- Leia primeiro `GPT_MANGO_CONTEXT.txt`.
- Confira o HEAD de `main` antes de editar.
- Não sobrescreva alterações recentes do outro assistente.
- Use os papéis acordados pelo usuário: Copilot implementa, ChatGPT desenha progressão/solução e Grok audita; o usuário pode reatribuir por tarefa. Defina um responsável e um revisor diferente para cada alteração.
- Registre escopo, caminhos, IDs exatos de quests (quando aplicável), revisão-base (SHA), dependências e critério de aceite.
- Não invente IDs de itens, entidades, advancements ou quests existentes.
- Diferencie claramente **verificado**, **não verificado** e **pendente**.
- Não declare uma tarefa concluída só porque o arquivo foi editado; valide referências, traduções e estrutura.
- Preserve alterações alheias. Se houver conflito no mesmo trecho, pare e documente antes de resolver.
- Toda alteração de gameplay deve respeitar as regras do contexto do projeto.
- Nenhum commit, push ou merge é presumido; siga a autorização explícita e o fluxo definido pelo usuário.
- `GPT_REVIEW.md` pertence às revisões do ChatGPT; `GROK_AUDIT.md` pertence às auditorias do Grok. Preserve ambos e responda em seção própria.

## Fila atual

### Correções e integridade
- [x] Criar contexto compartilhado e protocolo de colaboração.
- [x] Revisão cruzada: ChatGPT aprovou o protocolo no commit `6f39ab2` com ressalva de atribuição e Grok aprovou com duas correções; SHA e atribuição de MAMAO foram corrigidos nos registros.
- [ ] Confirmar os campos restantes da identificação: autoidentificação do ChatGPT ainda pendente; MAMAO/GitHub Copilot respondeu em `COPILOT_REPORT.md` (modelo subjacente **NÃO VERIFICADO** no modo Auto) e o usuário confirmou diretamente que Grok é Caio.
- [x] Corrigir chaves duplicadas e antigas na tradução da jornada Vanilla.
- [x] Completar as traduções das tarefas de componentes da Mango Star.
- [x] Atualizar `index.toml` com `packwiz refresh` e conferir o diff: 30/30 capítulos indexados, 0 entradas obsoletas e 0 capítulos ausentes. Como `core.autocrlf=true` neste Windows, o índice final foi gerado pelo Packwiz em cópia temporária reconstruída dos blobs Git canônicos; só `index.toml`/`pack.toml` gerados foram copiados. `.packwizignore` exclui os cinco documentos de coordenação.
- [ ] Depois de integrar o índice sincronizado, avaliar os mods restantes conforme a fila. Não criar capítulos nesta etapa; IDs dos mods continuam dependentes dos JARs exatos.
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

### Mods restantes para avaliar depois de sincronizar o Packwiz
- [ ] Pipez — capítulo ainda não publicado; não adicionar ao índice manualmente.
- [ ] RFTools Control — verificar progressão própria; não confundir com RFTools Base (biblioteca).
- [ ] Integrated Crafting — avaliar capítulo próprio, separado de Integrated Dynamics e Integrated Tunnels.
- [ ] Advanced Peripherals — verificar tarefas de automação/computação e IDs.
- [ ] Flux Networks — verificar progressão própria e IDs.
- [ ] Iron Furnaces — verificar se há progressão suficiente e localizar fonte/IDs da versão instalada.
- [ ] Super Factory Manager — avaliar capítulo próprio de automação.
- [ ] Applied Flux e Applied Pneumatics — avaliar capítulos próprios como addons, sem misturar com AE2 ou PneumaticCraft.
- [ ] GeOre e GeOre Additions — avaliar se oferecem tarefas verificáveis relevantes ou apenas geração de minérios.
- [ ] Revisar os demais mods de conteúdo do inventário de 313 arquivos; bibliotecas, correções e addons puramente de compatibilidade não precisam de capítulo.

### Pesquisa preliminar de mods candidatos (sem criar capítulos)
As referências abaixo foram localizadas em branches de código-fonte 1.21.x. Isso **não confirma** os IDs dentro dos JARs Packwiz; manter como NÃO VERIFICADO até inspecionar os arquivos exatos.
- [ ] **RFTools Control** — JAR `rftoolscontrol-1.21-8.0.4.jar`; branch `1.21_neo`; candidatos a validar: `rftoolscontrol:programmer`, `processor`, `workbench`, `node`, `cpu_core_500`, `ram_chip`, `network_card`, `program_card`.
- [ ] **Integrated Crafting** — JAR `integratedcrafting-1.21.1-neoforge-1.8.2.jar`; branch `master-1.21`; candidatos: `integratedcrafting:part_interface_crafting`, `part_interface_crafting_attuned`, `part_crafting_writer`.
- [ ] **Flux Networks** — JAR `FluxNetworks-1.21.1-8.0.0.jar`; branch `1.21`; candidatos: `fluxnetworks:flux_dust`, `flux_core`, `flux_controller`, `basic_flux_storage`, `flux_plug`, `flux_point`, `herculean_flux_storage`, `gargantuan_flux_storage`.
- [ ] **Super Factory Manager** — JAR `Super Factory Manager (SFM)-MC1.21.1-4.34.0.jar`; branch `1.21.1`; candidatos: `sfm:manager`, `cable`, `buffer`, `form`, `labelgun`, `printing_press`, `network_tool`.
- [ ] **Pipez** — JAR/version a conferir em `mods/pipez.pw.toml`; branch `1.21.1`; candidatos: `pipez:item_pipe`, `fluid_pipe`, `energy_pipe`, `gas_pipe`, `universal_pipe`, `wrench`, `filter_destination_tool`. O capítulo não foi publicado.

### Auditoria final
- [x] Sem IDs duplicados de quests, tasks ou rewards (verificação estática dos 30 capítulos).
- [x] Sem dependências apontando para quests inexistentes (verificação estática dos 30 capítulos).
- [x] Sem tarefas genéricas de checkmark (0 ocorrências nos capítulos).
- [ ] Sem capítulos/quests sem tradução PT-BR. Os títulos de todas as quests/tasks têm chave correspondente; a cobertura completa de capítulos/grupos permanece pendente.
- [ ] Instalação limpa testada. O índice foi atualizado com Packwiz; falta testar numa instância Minecraft limpa.

## Estado
A fila acima é um plano de trabalho. Os itens marcados como concluídos foram verificados no branch atual; os demais continuam pendentes.

Atualizações diretas do usuário (2026-12-06): o participante Grok é Caio; nesta etapa, deixar Grok de lado, sem solicitar/aguardar nova revisão, e priorizar a candidata. A identificação de Caio veio do usuário. A orientação sobre Grok é específica desta etapa, não uma mudança geral no papel de auditor.

## Tarefa prioritária — fechar uma versão candidata para teste do usuário

- [ ] **RESPONSÁVEL: GitHub Copilot (implementação e integração). REVISOR: ChatGPT (revisão de progressão/consistência). Grok não será acionado nesta etapa por orientação direta do usuário.**
- Revisão-base: `2aff48604b943f6946cc59629a54de9cf92574ef` (HEAD conhecido de `main` ao abrir esta tarefa).
- Objetivo: parar a expansão de conteúdo e preparar o estado atual do Mango para o usuário instalar e testar. Não adicionar novos mods, capítulos ou funcionalidades durante este fechamento, salvo correção indispensável identificada e documentada.
- **Prioridade 1 — Packwiz:** verificar se o workspace do Copilot contém a instância/pasta local do modpack. Se contiver, executar `packwiz refresh`, revisar o diff real de `index.toml` e validar os hashes; não editar hashes manualmente. Se não contiver, NÃO simular o comando nem inventar hashes: registrar claramente o bloqueio, o caminho/arquivo que o usuário precisa atualizar e os comandos exatos. Não declarar o índice corrigido sem diff gerado pelo Packwiz.
- **Prioridade 2 — integridade FTB Quests:** revisar os 30 arquivos de capítulo atuais, o índice, dependências, IDs de quests/tasks/rewards e traduções PT-BR. Corrigir referências quebradas e erros objetivos encontrados, preservando IDs existentes sempre que possível. Não criar capítulos novos.
- **Prioridade 3 — KubeJS e Mango Star:** revisar os scripts `kubejs/startup_scripts/mamao_items.js` e `kubejs/server_scripts/mamao_progression.js`; conferir nomes/IDs dos itens personalizados, correspondência entre itens registrados e receitas, ingredientes e referências a mods. Não afirmar que IDs de mods estão confirmados sem inspecionar os JARs exatos da instância. Corrigir inconsistências comprovadas e documentar qualquer validação impossível.
- **Prioridade 4 — identidade e documentação:** alinhar `pack.toml` (nome do pack), README, guia FTB Quests e comentários/documentos para o nome Mango e para os totais reais atuais. Remover números antigos contraditórios (por exemplo, 35 quests de mods) somente após recontagem. Atualizar instruções de instalação para uma instância limpa e versão correta do Minecraft/NeoForge/Java, sem inventar compatibilidade.
- **Prioridade 5 — validação automatizada:** executar todos os checks disponíveis no workspace para SNBT, JSON, KubeJS, traduções, IDs duplicados e dependências inexistentes. Separar resultados em VERIFICADO / NÃO VERIFICADO / PENDENTE. Não marcar teste no Minecraft como concluído sem realmente iniciar a instância e testar.
- **Entrega obrigatória:** publicar um relatório final em `COPILOT_REPORT.md` contendo SHA-base, arquivos alterados, resumo das correções, comandos executados, resultados dos checks, limitações e uma lista curta do que o usuário ainda precisa fazer para iniciar o teste. Atualizar os status desta tarefa e das pendências relacionadas em `GPT_TASKS.md`, sem apagar histórico ou sobrescrever conteúdo de outros participantes.
- **Critério de aceite:** uma versão candidata coerente e instalável pelo fluxo Packwiz, com índice sincronizado por ferramenta quando o workspace permitir, documentação alinhada, scripts e quests revisados, e bloqueios restantes explicitamente listados. Se a sincronização local for impossível, entregar todo o restante pronto e destacar que o usuário precisa executar o refresh; não declarar versão pronta/instalável até isso ser resolvido.
- **Publicação:** trabalhar em branch/fluxo seguro, preservar mudanças concorrentes e registrar o SHA de cada commit. Não substituir os arquivos de revisão do ChatGPT ou auditoria do Grok.

### Estado desta execução
- **VERIFICADO:** o `main` remoto mais recente foi integrado por merge normal `649f2f000b19e647922eadca7c1ee139c047d92e`, preservando os commits e a revisão do GPT.
- **VERIFICADO:** publicação fast-forward concluída; `main` foi confirmado no commit `398924ac1c10ebf5ab35da0b215b63eec57eee3e`. A branch remota candidata foi removida somente depois da verificação de que não havia trabalho exclusivo não integrado.
- **VERIFICADO:** `pack.toml` agora usa o nome Mango; o índice foi regenerado via Packwiz, mantendo 359 entradas e 30/30 capítulos, sem entradas ou capítulos removidos; hashes conferidos e `packwiz list` aprovado.
- **VERIFICADO:** totais do guia FTB Quests corrigidos de 35/10 para 140/27 após recontagem; a URL do README usa o nome canônico do repositório.
- **VERIFICADO:** a pasta `config/ftbquests/quests` e os 30 capítulos foram preservados; nenhuma exclusão/substituição de arquivos ou capítulos, nenhum mod/capítulo novo ou funcionalidade.
- **VERIFICADO:** a auditoria estática FTB/KubeJS e os bloqueios de JAR/runtime/Minecraft estão descritos em `COPILOT_REPORT.md`.
- [x] **CONCLUÍDO:** integração e fechamento documental compartilhado, incluindo resposta à retificação do ChatGPT registrada em `COPILOT_REPORT.md`. A base viva foi `origin/main` `c979edd86dee7788dfd23cf8a5a23720c2145f09`; o histórico é linear desde `399daf3e4b54857bbb71215647a68bf499b1ef7e`. Os commits GPT posteriores alteraram somente `GPT_REVIEW.md`, que foi preservado integralmente; a retificação do ChatGPT em `c979edd` confirma os fatos atualizados. A branch remota candidata foi removida após confirmar que não havia trabalho exclusivo e não foi recriada. Grok fica de lado, sem nova solicitação.
- **VERIFICADO no HEAD-base `c979edd`:** 30/30 capítulos presentes tanto na árvore quanto no `index.toml`; `pack.toml` declara Mango; o guia FTB registra 140 quests/27 capítulos; README aponta para a URL canônica do installer. Os 359 hashes e `packwiz list` foram verificados.
- **VERIFICADO:** os valores 11 entradas/MAMAO/35 quests e a observação antiga da URL em `GPT_REVIEW.md` são de um snapshot superado, conforme retificação do ChatGPT no commit `c979edd`; nenhuma revisão foi editada ou sobrescrita.
- [ ] **PENDENTE:** verificar IDs externos contra os JARs exatos; executar KubeJS no runtime; testar instalação/carregamento em instância Minecraft limpa; substituir as texturas provisórias de itens customizados; e confirmar a intenção dos cinco blueprints auxiliares. O fechamento documental não conclui nem substitui essas validações ou decisões.
- **PENDENTE/BLOQUEANTE:** não declarar instalável ou testado até conferir JARs exatos e validar em instância limpa do Minecraft. Nenhuma revisão nova de Grok será solicitada nesta etapa.
