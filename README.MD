# 🏎️ F1 API

Uma API em Node.js + Fastify que fornece informações sobre equipes e pilotos da Fórmula 1 (temporada 2025).
Os dados estão armazenados localmente em JSON, usando uma arquitetura organizada de Controller → Service → Repository → Route.

---


## 🚀 Endpoints

- GET /teams → Lista todas as equipes

- GET /teams/:id → Retorna uma equipe pelo ID 

- GET /drivers → Lista todos os pilotos

- GET /drivers/:id → Retorna um piloto pelo ID



---

## 🛠️ Tecnologias utilizadas

- [Node.js](https://nodejs.org/)  
- [TypeScript](https://www.typescriptlang.org/)  
- [tsx](https://github.com/esbuild-kit/tsx) → para rodar TypeScript diretamente  
- [tsup](https://tsup.egoist.dev/) → empacotamento para produção 
- [Fastify] 
- [@fastify/cors]

---

## 🚀 Como rodar o projeto

### Pré-requisitos
- Node.js 20+
- npm ou yarn

### Passos

1. Clone este repositório:
   ```bash
   https://github.com/fabynho/node-minimal-api-formula-1.git
   