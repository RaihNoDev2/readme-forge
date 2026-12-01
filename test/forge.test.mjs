import test from "node:test";
import assert from "node:assert/strict";
import { generateReadme } from "../dist/index.js";

test("gera README com seções essenciais", () => {
  const md = generateReadme({ name: "minha-lib", description: "Uma lib incrível" });
  assert.match(md, /^# minha-lib/);
  assert.match(md, /Uma lib incrível/);
  assert.match(md, /## ✨ Features/);
  assert.match(md, /## 📦 Instalação/);
  assert.match(md, /## 🚀 Uso/);
  assert.match(md, /## 📄 Licença/);
  assert.match(md, /MIT/);
});

test("inclui badges quando repo informado", () => {
  const md = generateReadme({ name: "x", repo: "RaihNoDev2/x" });
  assert.match(md, /img.shields.io\/github\/stars\/RaihNoDev2\/x/);
});

test("sem badges quando badges=false", () => {
  const md = generateReadme({ name: "x", badges: false });
  assert.doesNotMatch(md, /img.shields.io/);
});

test("features customizadas e autor", () => {
  const md = generateReadme({
    name: "x",
    author: "RaihNoDev",
    features: ["rápido", "leve"],
  });
  assert.match(md, /- rápido/);
  assert.match(md, /- leve/);
  assert.match(md, /© RaihNoDev/);
});
