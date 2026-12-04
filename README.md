# Carta Aberta — Ecossistema Completo (Android, iOS, Protótipo & Painel Rai & Lu)

Projeto completo de estudo editorial, identidade visual, protótipo interativo, aplicativo mobile (**React Native + Expo + TypeScript** para Android e iOS), **Painel Administrativo do Rai & Lu** e **Schema Supabase** para o ministério **Carta Aberta Cast** (`@cartabertacast` / `@cartaabertacast_`).

> *“Melhor é serem dois do que um... o cordão de três dobras não se rebenta com facilidade.”* — **Eclesiastes 4:9-12 (ARA)**  
> **Deus nosso centro ♥**

---

## Estrutura do Projeto

| Pasta / Arquivo | Descrição | Como Abrir / Executar |
|---|---|---|
| **[prototype/index.html](prototype/index.html)** | **Etapa 1 — Protótipo Interativo Mobile + Brandbook Visual** (testável direto no navegador com troca de perfil Homem/Mulher/Casal e tema Dia/Quarta Vigília). | Abra `prototype/index.html` no navegador. |
| **[mobile/](mobile/README.md)** | **Etapa 2 — Aplicativo Mobile Real (Android & iOS)** em React Native + Expo + TypeScript com as 5 abas, Onboarding, Momento Diário, Trilhas, Altar, Cast/Player e Minha Carta. | `cd mobile` → `npm.cmd install` → `npx.cmd expo start` |
| **[admin/index.html](admin/index.html)** | **Etapa 3 — Painel Administrativo Rai & Lu** (editor de Momento Diário, importador de vídeos do YouTube para Trilhas, agenda de Lives/Quarta Vigília com prévia de Push e moderação do Mural de Intercessão). | Abra `admin/index.html` no navegador. |
| **[supabase/schema.sql](supabase/schema.sql)** | **Banco de Dados PostgreSQL / Supabase** com todas as tabelas e **Row Level Security (RLS)** garantindo privacidade absoluta do caderno *Minha Carta* e das *Cartas Abertas do Casal*. | Cole e execute no SQL Editor do Supabase. |
| **[docs/](docs/01-estudo-editorial-e-audiencia.md)** | **Documentação Completa:**<br>1. [Estudo Editorial e Audiência](docs/01-estudo-editorial-e-audiencia.md)<br>2. [Estratégia de Produto e Funcionalidades](docs/02-estrategia-produto-e-funcionalidades.md)<br>3. [Identidade Visual & Design System](docs/03-identidade-visual-e-design-system.md)<br>4. [Arquitetura UX e Fluxos](docs/04-arquitetura-ux-e-fluxos.md)<br>5. [Guia de GitHub & Hospedagem na VPS](docs/05-guia-github-e-vps.md) | Leitura direta em Markdown. |
| **[Dockerfile](Dockerfile) / [docker-compose.yml](docker-compose.yml)** | **Deploy pronto para VPS** (Docker, EasyPanel, Coolify, Portainer ou Nginx nativo via `deploy/deploy-vps.sh`). | `docker compose up -d --build` |
