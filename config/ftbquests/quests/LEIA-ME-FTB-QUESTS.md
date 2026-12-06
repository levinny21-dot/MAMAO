# FTB Quests — Mango

Arquivos de missões do Mango para Minecraft 1.21.1 / NeoForge.

## Instalação e atualização
1. Feche o jogo.
2. Atualize a instância pelo Packwiz.
3. Se estiver testando manualmente, copie a pasta `config/ftbquests/quests` para a instância.
4. Abra o mundo e use `/ftbquests reload` ou reinicie o jogo.

## Organização atual
- **Minecraft: Do Zero à Elytra**: trilha principal do primeiro tronco até a Elytra.
- **Chefes de Minecraft**: desafios opcionais contra chefes vanilla.
- **Deeper and Darker**: chefes próprios do mod.
- **Oritech**: progressão industrial em cadeia.
- **Applied Energistics 2**: rede ME e automação.
- **Draconic Evolution**: desafio do Draconic Guardian.
- **Projeto final**: componentes personalizados do KubeJS, ainda em revisão para virar a Mango Star.

As missões secretas e de exploração ficam como opcionais e não travam a trilha principal.

## Conquistas especiais implementadas
- **A Idade da Pedra**: recompensa de 8 pães e 6 níveis de experiência ao obter uma picareta de pedra.
- **Por que você fez isso?**: exige as cinco ferramentas de madeira.
- **Santa Enxada!!!**: exige uma enxada de Netherite.
- **Visita ao Bafomé**: detecta a entrada no Nether.
- **Minhas mãos doem**: advancement personalizada concedida ao quebrar troncos/madeiras naturais com a mão vazia.

## Observações técnicas
- A conquista de mãos vazias usa um evento server-side do KubeJS e uma advancement própria em `kubejs/data/mango/advancement`.
- As missões de item não consomem os itens.
- Nenhuma receita, máquina ou dimensão é bloqueada pelas quests.
- A Mango Star ainda não foi configurada para exigir a conclusão de todos os capítulos dos mods; isso só será feito depois que os capítulos de conteúdo estiverem completos e validados.

## Tradução
Os títulos e descrições do FTB Quests ficam em `config/ftbquests/quests/lang/pt_br.snbt`.
