// MAMAO - receitas originais dos componentes da Tech Star
// As receitas usam materiais dos mods presentes no modpack.

ServerEvents.recipes(event => {
  // Liga Infundida: material intermediario da progressao industrial.
  event.shaped('4x kubejs:infused_alloy', [
    'ABA',
    'CDC',
    'ABA'
  ], {
    A: 'minecraft:iron_ingot',
    B: 'ae2:fluix_crystal',
    C: 'minecraft:redstone',
    D: 'minecraft:amethyst_shard'
  }).id('mamao:progression/infused_alloy')

  // Nucleo do Reator Estelar.
  event.shaped('kubejs:stellar_reactor_core', [
    'ABA',
    'CDC',
    'EFE'
  ], {
    A: 'oritech:duratium_ingot',
    B: 'oritech:plutonium_pellet',
    C: 'kubejs:infused_alloy',
    D: 'oritech:atomic_forge_block',
    E: 'oritech:machine_core_3',
    F: 'oritech:advanced_computing_engine'
  }).id('mamao:tech_star/stellar_reactor_core')

  // Singularidade Quântica.
  event.shaped('kubejs:quantum_singularity', [
    'ABA',
    'CDC',
    'EFE'
  ], {
    A: 'ae2:fluix_crystal',
    B: 'oritech:fluxite',
    C: 'kubejs:infused_alloy',
    D: 'ae2:singularity',
    E: 'draconicevolution:chaos_shard',
    F: 'minecraft:nether_star'
  }).id('mamao:tech_star/quantum_singularity')

  // Matriz Autonoma.
  event.shaped('kubejs:autonomous_matrix', [
    'ABA',
    'CDC',
    'EFE'
  ], {
    A: 'ae2:controller',
    B: 'ae2:molecular_assembler',
    C: 'kubejs:infused_alloy',
    D: 'oritech:advanced_computing_engine',
    E: 'ae2:engineering_processor',
    F: 'oritech:processing_unit'
  }).id('mamao:tech_star/autonomous_matrix')

  // Fragmento do Vazio.
  event.shaped('kubejs:void_fragment', [
    'ABA',
    'CDC',
    'EFE'
  ], {
    A: 'minecraft:echo_shard',
    B: 'minecraft:sculk_catalyst',
    C: 'kubejs:infused_alloy',
    D: 'deeperdarker:heart_of_the_deep',
    E: 'minecraft:ender_eye',
    F: 'minecraft:nether_star'
  }).id('mamao:tech_star/void_fragment')

  // Estrela Morta.
  event.shaped('kubejs:dead_star', [
    'ABA',
    'CDC',
    'EFE'
  ], {
    A: 'draconicevolution:chaos_shard',
    B: 'minecraft:nether_star',
    C: 'kubejs:infused_alloy',
    D: 'draconicevolution:draconium_block',
    E: 'oritech:duratium_ingot',
    F: 'oritech:plutonium_pellet'
  }).id('mamao:tech_star/dead_star')

  // Montagem final: os cinco componentes e o projeto liberado pelas quests.
  event.shaped('kubejs:tech_star', [
    'ABC',
    'DEF',
    '   '
  ], {
    A: 'kubejs:stellar_reactor_core',
    B: 'kubejs:quantum_singularity',
    C: 'kubejs:autonomous_matrix',
    D: 'kubejs:void_fragment',
    E: 'kubejs:dead_star',
    F: 'kubejs:tech_star_blueprint'
  }).id('mamao:tech_star/final_assembly')
})
