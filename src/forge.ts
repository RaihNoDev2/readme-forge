/**
 * readme-forge — gera um README.md profissional a partir de metadados.
 */

export interface ReadmeOptions {
  /** Nome do projeto. */
  name: string;
  /** Descrição curta. */
  description?: string;
  /** Autor (para o rodapé de licença). */
  author?: string;
  /** Repositório no formato "owner/repo" (para badges). */
  repo?: string;
  /** Licença (padrão: MIT). */
  license?: string;
  /** Comando de instalação (padrão: npm install). */
  install?: string;
  /** Bloco de exemplo de uso. */
  usage?: string;
  /** Incluir badges (padrão: true). */
  badges?: boolean;
  /** Recursos listados na seção Features. */
  features?: string[];
}

export function generateReadme(options: ReadmeOptions): string {
  const {
    name,
    description = "",
    author = "",
    repo,
    license = "MIT",
    install = "npm install",
    usage,
    badges = true,
    features = [],
  } = options;

  const lines: string[] = [];

  lines.push(`# ${name}`, "");

  if (description) lines.push(description, "");

  if (badges) {
    const badgesLine: string[] = [
      `![License: ${license}](https://img.shields.io/badge/License-${encodeURIComponent(
        license
      )}-blue.svg)`,
    ];
    if (repo) {
      badgesLine.push(
        `![Stars](https://img.shields.io/github/stars/${repo}?style=flat)`,
        `![Issues](https://img.shields.io/github/issues/${repo})`
      );
    }
    lines.push(badgesLine.join(" "), "");
  }

  lines.push("---", "");

  lines.push("## ✨ Features", "");
  if (features.length > 0) {
    for (const feature of features) lines.push(`- ${feature}`);
  } else {
    lines.push("- 🚀 Feature um", "- ⚡ Feature dois", "- 🛠️ Feature três");
  }
  lines.push("");

  lines.push("## 📦 Instalação", "", "```bash", install, "```", "");

  lines.push("## 🚀 Uso", "");
  if (usage) {
    lines.push("```ts", usage, "```", "");
  } else {
    lines.push("```ts", `import {} from "${name}";`, "```", "");
  }

  lines.push("## 🤝 Contribuindo", "");
  lines.push("Contribuições são bem-vindas! Abra uma issue ou envie um pull request.", "");

  lines.push("## 📄 Licença", "");
  lines.push(`${license}${author ? ` © ${author}` : ""}`, "");

  return lines.join("\n");
}
