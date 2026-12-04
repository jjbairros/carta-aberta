# Carta Aberta — App Mobile (Android & iOS)

Aplicativo construído em **React Native + Expo + TypeScript** com a identidade visual **Pergaminho Vivo (Dia)** e **Quarta Vigília (03:00 AM)**.

## Como rodar no seu celular (Android ou iOS)

1. Instale o aplicativo **Expo Go** no seu celular (Google Play ou App Store).
2. No terminal do Windows (PowerShell), execute:

```powershell
cd c:\CartaAberta\mobile
npm.cmd install
npx.cmd expo start
```

3. Escaneie o **QR Code** exibido no terminal com o Expo Go (Android) ou Câmera (iOS).
4. Para verificar tipos TypeScript:

```powershell
npm.cmd run typecheck
```

## Publicação nas Lojas (Google Play & App Store)

Com uma conta gratuita na Expo (EAS):

```powershell
npx.cmd eas-cli login
npx.cmd eas-cli build --platform android
npx.cmd eas-cli build --platform ios
```

## Telas e Recursos Implementados

- **Onboarding:** Escolha de jornada (*Dele para Eles — Rai*, *Dele para Elas — Lu*, *Juntos no Altar — Casais*) + código de pareamento conjugal (`CARTA-412`).
- **Início Adaptativo:** Saudação, banner da **Quarta Vigília (03h)** + **Quartas às 12h** + **Série Lucas**, card **Momento Diário** (com oração de abertura e versículo grifado em marca-texto), *Continuar ouvindo* e *Pílulas de Palavra*.
- **Palavra & Trilhas:** Filtros (*Eles*, *Elas*, *Casais*, *Bíblia*), detalhes de trilha com perguntas de mesa e área privada **Planos de Batalha + Botão SOS de Oração**.
- **Altar (Aba Central):** *Juntos no Altar* (sincronização do casal + *Cartas Abertas*), *Quarta Vigília* (cronômetro de oração guiada em 4 etapas) e *Mural de Intercessão* (*“Orei por você”*).
- **Cast & Player Híbrido:** Busca por tema/versículo, alternância Vídeo ↔ Só Áudio, capítulos, versículos ARA, download offline, Mini-Player persistente e salvar minuto na *Minha Carta*.
- **Minha Carta:** Caderno espiritual *“Deus nosso centro ♥”*, *Ritmo de Graça*, *Memórias de Betel*, acessibilidade (`A-` / `A` / `A+`) e troca de tema (automático 22h–05h ou manual).
