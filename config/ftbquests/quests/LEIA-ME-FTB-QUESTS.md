# FTB Quests pronto — TECH MODPACK (PT-BR)

Este pacote agora inclui arquivos reais do FTB Quests em SNBT para Minecraft 1.21.1.

## Instalação
1. Feche o jogo.
2. Copie a pasta `config/ftbquests/quests` deste pacote para a pasta `config/` da sua instância.
3. Se já existir `config/ftbquests/quests`, faça backup e mescle com cuidado; não sobrescreva quests existentes sem backup.
4. Inicie o jogo e execute `/ftbquests reload` (ou reinicie o mundo).
5. Abra o livro do FTB Quests.

## O que já está criado
- 2 grupos de capítulos.
- 9 capítulos: Comece por Aqui, Sistemas Industriais, Energia e Reatores, Armazenamento e Redes, Produção de Recursos, Exploração e Espaço, Projetos de Megabase, Automação Universal e Projeto: Tech Star.
- 42 missões no total.
- 6 missões que entregam os 6 projetos físicos do KubeJS.
- Missão final que detecta `kubejs:tech_star` no inventário sem consumir o item.

## Importante sobre a liberdade do modpack
- A progressão global está em modo `flexible`.
- Todos os capítulos-guia ficam abertos desde o começo.
- Nenhuma receita, máquina, dimensão ou mod existente é bloqueado.
- Somente as seis receitas especiais do KubeJS exigem os projetos físicos.
- A única cadeia de dependências é a do projeto opcional da Tech Star.

## Sobre a Automação Universal e o JEI
O capítulo inicial contém uma checklist de auditoria. As tarefas são checkmarks manuais; FTB Quests não comprova sozinho que uma máquina está automatizada. Para gerar uma lista por item a partir do JEI real, precisamos de uma exportação dos IDs de itens/receitas da sua instância em funcionamento. Este pacote não inventa IDs dos mods.

## Como recuperar projetos perdidos
As cinco missões de componentes e as duas missões de projeto final podem ser repetidas (`can_repeat: true`), permitindo recuperar os projetos por meio do próprio livro. A missão de entrega da Tech Star não é repetível.

## IDs importantes
- Auditoria Universal: `201DC6C0DB652E80`
- Projeto da Tech Star: `7B94EBACD404E256`
- Entrega da Tech Star: `570222AE85F3EA42`

## Tradução
Edite somente `config/ftbquests/quests/lang/pt_br.snbt` para alterar títulos e descrições. Não altere os IDs hexadecimais nos nomes das chaves.
