// MAMAO - itens exclusivos da progressao tecnologica
// Itens registrados aqui exigem reiniciar o jogo/servidor apos alteracoes.

StartupEvents.registry('item', event => {
  event.create('infused_alloy')
    .texture('minecraft:item/amethyst_shard')

  event.create('stellar_reactor_core')
    .texture('minecraft:item/blaze_rod')
    .maxStackSize(1)

  event.create('quantum_singularity')
    .texture('minecraft:item/ender_eye')
    .maxStackSize(1)

  event.create('autonomous_matrix')
    .texture('minecraft:item/comparator')
    .maxStackSize(1)

  event.create('void_fragment')
    .texture('minecraft:item/echo_shard')
    .maxStackSize(1)

  event.create('dead_star')
    .texture('minecraft:item/nether_star')
    .maxStackSize(1)

  event.create('stellar_reactor_core_blueprint')
    .texture('minecraft:item/paper')
    .maxStackSize(1)

  event.create('quantum_singularity_blueprint')
    .texture('minecraft:item/ender_eye')
    .maxStackSize(1)

  event.create('autonomous_matrix_blueprint')
    .texture('minecraft:item/map')
    .maxStackSize(1)

  event.create('void_fragment_blueprint')
    .texture('minecraft:item/echo_shard')
    .maxStackSize(1)

  event.create('dead_star_blueprint')
    .texture('minecraft:item/writable_book')
    .maxStackSize(1)

  event.create('tech_star_blueprint')
    .texture('minecraft:item/filled_map')
    .maxStackSize(1)

  event.create('tech_star')
    .texture('minecraft:item/nether_star')
    .glow(true)
    .maxStackSize(1)
})
