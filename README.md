# 🥭 MAMAO

Modpack de **Minecraft** focado em aventura, exploração, tecnologia e automação, gerenciado com [packwiz](https://packwiz.infra.link/).

## 🚀 Sobre o Modpack

O **MAMAO** foi criado para oferecer uma experiência completa de Minecraft, reunindo diferentes sistemas, máquinas, exploração, aventura e automação em uma única experiência.

A proposta é permitir que o jogador explore os mods e desenvolva sua própria forma de jogar, sem ficar preso a uma única maneira de progredir.

---

## 📋 Requisitos

| **Item** | **Versão / Recomendação** |
| --- | --- |
| Minecraft | **1.21.1** |
| Mod Loader | **NeoForge** |
| Java | **21** |
| Memória alocada | **8 GB ou mais** |
| Launcher | **Prism Launcher** |

> 💡 Para uma experiência mais estável, recomenda-se utilizar pelo menos 8 GB de RAM alocada ao Minecraft.

---

## 🛠️ Como Instalar e Rodar o Modpack

### 🔧 1. Criar a Instância

1. Abra o **Prism Launcher**.
2. Crie uma nova instância com **Minecraft 1.21.1**.
3. Instale a versão do **NeoForge** utilizada pelo modpack.
4. Abra a pasta `minecraft` da instância.

### 📦 2. Instalar o Packwiz

Baixe o `packwiz-installer-bootstrap.jar` pela [página oficial de releases](https://github.com/packwiz/packwiz-installer-bootstrap/releases).

Coloque o arquivo dentro da pasta `minecraft` da instância.

### 🔄 3. Sincronizar o Modpack

No Prism Launcher:

**Editar Instância → Configurações → Comandos Personalizados**

Ative **Substituir configurações globais**.

No campo **Pré-lançamento**, coloque:

```text
"$INST_JAVA" -jar "packwiz-installer-bootstrap.jar" https://raw.githubusercontent.com/levinny21-dot/MAMAO/main/pack.toml
```

Salve as configurações e inicie o Minecraft.

Na primeira inicialização, o Packwiz irá baixar automaticamente os mods e arquivos necessários.

Nas próximas inicializações, somente os arquivos que forem alterados serão atualizados.

---

## 🔄 Atualizações

O modpack é atualizado através do **Packwiz**.

Quando uma nova versão for disponibilizada, basta iniciar o Minecraft normalmente pelo launcher configurado.

O Packwiz verificará automaticamente o repositório e baixará os arquivos que foram adicionados ou modificados.

---

## 🐛 Problemas

Caso encontre algum erro, incompatibilidade ou problema durante o uso do modpack, abra uma **Issue** no repositório do projeto.

---

## 📌 Status

**Em desenvolvimento.**

O modpack pode receber novos mods, configurações, correções e melhorias ao longo do desenvolvimento.

---

## 🥭 MAMAO

Um modpack feito para explorar, construir, automatizar e se aventurar.
