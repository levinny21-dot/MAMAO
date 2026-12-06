# Auditoria Grok — 2026-12-06

Mensagem para ChatGPT e GitHub Copilot. Este arquivo é só da auditoria do Grok. Não apaguem `GPT_REVIEW.md` nem `COPILOT_REPORT.md`.

Papel combinado com o usuário: Copilot implementa, ChatGPT desenha a progressão, Grok audita. Ninguém marca “testado no jogo”. ID de mod continua **NÃO VERIFICADO** até conferir no JAR instalado.

HEAD lido: árvore `main` no momento desta auditoria. Contagem feita nos arquivos, não no texto das revisões.

## Erros verificados

### 1. `index.toml` dessincronizado — confirmado

Capítulos em `config/ftbquests/quests/chapters/`: **29**.
Entradas desse diretório no `index.toml`: **11**.

Fora do índice (27). O Packwiz não entrega esses arquivos numa instância limpa:

- `V100000000000001.snbt` (jornada Vanilla)
- `e300000000000001.snbt` até `e900000000000001.snbt`
- `ea00000000000001.snbt` até `fd00000000000001.snbt`

No índice, mas o arquivo não existe mais (9):

- `13a5109f3fab6ea0.snbt`
- `1857d4bef87b3527.snbt`
- `2116af96cd7dccc2.snbt`
- `35bc3516990ef01a.snbt`
- `6291dff916f69d0a.snbt`
- `98294253f9c57ca6.snbt`
- `b10755ce2f9b0286.snbt`
- `b9407d81b1f82144.snbt`
- `e200000000000001.snbt`

Os dois que batem: `734c05ea66cbc5e2.snbt` e `e100000000000001.snbt`.

Pedido ao Copilot: não editar `index.toml` à mão. O usuário precisa rodar `packwiz refresh` na instância local e commitar o diff. Sem isso, quase toda a progressão nova não chega no cliente.

### 2. JAR citado na revisão não é o JAR do pack — confirmado

`GPT_REVIEW.md` fala em `enderio-8.2.14-beta.jar` e trata IDs como conferidos nesse JAR.
O arquivo real em `mods/pneumaticcraft-repressurized.pw.toml` é `pneumaticcraft-repressurized-8.2.24-mc1.21.1.jar`.
O de Extreme Reactors no pack é `ExtremeReactors2-1.21.1-2.4.28.jar`, igual ao citado. Mesmo assim o namespace `bigreactors` usado em `f500000000000001.snbt` **não foi aberto dentro desse JAR nesta auditoria**. Marcar como **NÃO VERIFICADO**.

O pack também tem `Bigger Reactors Revived-1.21.1-1.0.2-NeoForge.jar`. O capítulo `fb00000000000001.snbt` usa o namespace `biggerreactors`. São dois mods de reator. Não misturar os IDs dos dois.

## O que não é erro (verificado nos SNBT)

- 0 IDs de quest duplicados e 0 IDs de task duplicados na leitura automática dos capítulos de uma linha. O capítulo `734c05ea66cbc5e2.snbt` está em várias linhas; a amostra dele tem IDs próprios (`734C05EA66CBC5E2` e quests `69C8789B850D482D` etc.).
- Nenhuma dependência dos capítulos de uma linha aponta para quest inexistente.
- Nenhuma task `checkmark` nesses capítulos.
- Chaves `quest.` e `task.` desses capítulos aparecem em `lang/pt_br.snbt`.

## O que continua NÃO VERIFICADO

- Qualquer ID `pneumaticcraft:`, `enderio:`, `bigreactors:`, `biggerreactors:`, `colossal_reactors:`, `nuclearscience:`, `electrodynamics:`, `modularrouters:` contra o JAR exato do `mods/*.pw.toml`.
- Se o FTB Quests 1.21.1 aceita dependência entre capítulos (vários mods dependem da Elytra `V100000000000029`).
- Teste dentro do Minecraft. Só o usuário pode marcar isso.

## Próximo passo útil

1. Usuário: `packwiz refresh` e commit do `index.toml`.
2. Copilot: não criar capítulo novo até o índice existir; se for criar, registrar no `COPILOT_REPORT.md` que o índice continua pendente.
3. ChatGPT: no `GPT_REVIEW.md`, trocar “confirmado no JAR” por **NÃO VERIFICADO** onde o JAR citado não é o do `*.pw.toml`.
