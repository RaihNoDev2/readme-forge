<div align="center">

# readme-forge

**Gera um README.md profissional com badges, seções e estrutura pronta — em um comando.**

[![CI](https://img.shields.io/github/actions/workflow/status/RaihNoDev2/readme-forge/ci.yml?style=for-the-badge&labelColor=0D1117&logo=github)](../../actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-DC5368?style=for-the-badge&labelColor=0D1117)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white&labelColor=0D1117)](https://www.typescriptlang.org)
[![Zero deps](https://img.shields.io/badge/dependencies-0-9F3047?style=for-the-badge&labelColor=0D1117)](#)

</div>

---

## ✨ O que faz

- 📝 Gera um README completo com título, descrição e badges
- 🏷️ Badges de licença, estrelas e issues (quando o repo é informado)
- 🧱 Seções padronizadas: Features, Instalação, Uso, Contribuindo, Licença
- 🪶 **Zero dependências**

## 📦 Instalação

```bash
npm install -g @raihnodev/readme-forge
```

## 🚀 Uso

```bash
readme-forge minha-lib -d "Uma biblioteca incrível" -a "RaihNoDev" -r RaihNoDev2/minha-lib
```

Gera o `README.md` no diretório atual.

### Opções

| Flag | Descrição |
|------|-----------|
| `-d, --description` | Descrição curta |
| `-a, --author` | Autor |
| `-r, --repo` | Repositório (`owner/repo`) para badges |
| `-o, --out` | Arquivo de saída (padrão `README.md`) |
| `--force` | Sobrescrever se existir |
| `-h, --help` | Ajuda |
| `-v, --version` | Versão |

## 🧩 Uso programático

```ts
import { generateReadme } from "@raihnodev/readme-forge";

const md = generateReadme({
  name: "minha-lib",
  description: "Uma lib incrível",
  repo: "RaihNoDev2/minha-lib",
  features: ["rápida", "tipada", "sem deps"],
});

console.log(md);
```

## 🧪 Testes

```bash
npm install
npm test
```

## 📄 Licença

MIT © [RaihNoDev](https://github.com/RaihNoDev2)
