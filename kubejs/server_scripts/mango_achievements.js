// Mango - conquistas especiais do Minecraft
// Concede uma advancement quando o jogador quebra madeira com a mão vazia.

BlockEvents.broken(event => {
  const player = event.player;
  if (!player || !player.mainHandItem.isEmpty()) return;

  const block = event.block;
  const isLog = block.hasTag('minecraft:logs');
  const id = String(block.id);
  const isWoodFamily = id.endsWith('_stem') || id.endsWith('_hyphae') || id.endsWith('_wood');

  if (!isLog && !isWoodFamily) return;

  // O comando é executado como o próprio jogador, por isso @s aponta para ele.
  player.runCommandSilent('advancement grant @s only mango:minhas_maos_doem');
});
