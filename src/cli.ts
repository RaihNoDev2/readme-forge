#!/usr/bin/env node
import { writeFile, access } from "node:fs/promises";
import { generateReadme } from "./forge.js";

const VERSION = "1.0.0";

function printHelp(): void {
  console.log(
    [
      "",
      "readme-forge — gera um README.md profissional",
      "",
      "Uso:",
      "  readme-forge <nome> [opções]",
      "",
      "Opções:",
      "  -d, --description <texto>  Descrição curta",
      "  -a, --author <nome>        Autor",
      "  -r, --repo <owner/repo>    Repositório para badges",
      "  -o, --out <arquivo>        Arquivo de saída (padrão: README.md)",
      "      --force                Sobrescrever se existir",
      "  -h, --help                 Ajuda",
      "  -v, --version              Versão",
      "",
    ].join("\n")
  );
}

async function exists(path: string): Promise<boolean> {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function main(): Promise<void> {
  const argv = process.argv.slice(2);

  let name: string | undefined;
  let description: string | undefined;
  let author: string | undefined;
  let repo: string | undefined;
  let out = "README.md";
  let force = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") return printHelp();
    if (arg === "-v" || arg === "--version") {
      console.log(VERSION);
      return;
    }
    if (arg === "--force") {
      force = true;
      continue;
    }
    if (arg === "-d" || arg === "--description") {
      description = argv[++i];
      continue;
    }
    if (arg === "-a" || arg === "--author") {
      author = argv[++i];
      continue;
    }
    if (arg === "-r" || arg === "--repo") {
      repo = argv[++i];
      continue;
    }
    if (arg === "-o" || arg === "--out") {
      out = argv[++i] ?? out;
      continue;
    }
    if (!arg.startsWith("-") && name === undefined) {
      name = arg;
    }
  }

  if (!name) {
    printHelp();
    process.exitCode = 1;
    return;
  }

  if (!force && (await exists(out))) {
    console.error(`Arquivo "${out}" já existe. Use --force para sobrescrever.`);
    process.exit(1);
  }

  const content = generateReadme({ name, description, author, repo });
  await writeFile(out, content, "utf8");
  console.log(`✅ README gerado em ${out}`);
}

main().catch((err) => {
  console.error("Erro:", err instanceof Error ? err.message : err);
  process.exit(1);
});
