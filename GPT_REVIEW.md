# Revisões do ChatGPT — Mango

Este arquivo registra auditorias e correções feitas após comparar o estado do repositório com `GPT_MANGO_CONTEXT.txt`.

## Revisão inicial — 2026-12-06

Branch analisada: `main`.

### Corrigido nesta revisão
- [x] Removidas chaves antigas da quest de Elytra (`V10000000000001C`) e a chave antiga de task (`V10000000000011C`).
- [x] Eliminada a duplicidade de tradução de `quest.V100000000000028`. A quest `V100000000000028` representa a Fortaleza; a coleta de carapaças de Shulker permanece em `V100000000000033`.
- [x] Eliminada a duplicidade de `task.V10000000000012C`; agora ela descreve apenas a tarefa de encontrar a Fortaleza.
- [x] Adicionadas as seis traduções ausentes das tasks de componentes e da Mango Star no capítulo final.

### Correção adicional
- [x] A quest de montagem da Mango Star (`7B94EBACD404E256`) agora depende das 35 quests dos dez capítulos de mods atuais, além das cinco quests dos componentes. A quest final da estrela continua dependente da montagem.

### Capítulo adicionado — PneumaticCraft
- [x] Criado `ed00000000000001.snbt` com 7 quests encadeadas, liberadas após a Elytra.
- [x] IDs dos itens e blocos confirmados no registro de código-fonte da branch `1.21` do projeto oficial TeamPneumatic; namespace `pneumaticcraft` confirmado em `Names.MOD_ID`.
- [ ] Ainda falta validar o carregamento no FTB Quests dentro do Minecraft e confirmar que a versão exata do JAR empacotado corresponde ao código consultado.
- [ ] O novo capítulo ainda não está listado em `index.toml`; executar `packwiz refresh` na instância local.

### Problemas ainda abertos
- `index.toml`: no HEAD auditado, 9 entradas apontam para capítulos inexistentes e 11 capítulos atuais não estão indexados. Executar `packwiz refresh` na pasta local do pack e revisar o diff.
- Jornada Vanilla: a estrutura tem 22 quests, mas há saltos de progressão que merecem expansão e teste.
- IDs de itens e entidades dos capítulos de mods ainda precisam ser confirmados contra os arquivos/registries das versões instaladas.
- Sintaxe e comportamento de dependências cross-chapter ainda precisam ser testados em jogo.

### Contagem observada
- 13 capítulos SNBT.
- 68 quests e 77 tasks nos capítulos atuais.
- Nenhum ID de quest ou task duplicado entre os capítulos na auditoria automatizada.
- Seis tasks do capítulo Mango Star estavam sem tradução antes desta correção.

### Limites da revisão
A leitura dos arquivos não substitui teste dentro do Minecraft. IDs de mods e o comportamento de dependências devem permanecer como **não verificados** até serem testados na instância-alvo.
