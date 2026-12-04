# 04. Arquitetura de Informação, UX e Fluxos de Navegação — App Carta Aberta

> **Princípio-Guia de UX:** *“Fácil como abrir uma Bíblia na mesa de casa. Profundo como uma conversa sincera com Deus.”*  
> Projetado para atender com igual facilidade um jovem casal de 25 anos e um irmão ou irmã de 60+ anos que acompanha as lives de oração.

---

## 1. Mapa de Navegação Principal (5 Abas Claras + Mini-Player Persistente)

Evitamos menus hambúrguer escondidos e hierarquias profundas. Toda a experiência do aplicativo cabe com naturalidade em **5 destinos claros na Barra Inferior (Bottom Tab Bar)**, sempre acessíveis com o polegar (zona ergonômica de uma mão):

```mermaid
flowchart TB
    SPLASH["Splash & Onboarding<br/>(Escolha: Homem / Mulher / Casal + Pareamento)"] --> TABBAR

    subgraph TABBAR["Navegação Principal (Bottom Tab Bar)"]
        direction LR
        T1["1. Início<br/>(Home Adaptativa)"]
        T2["2. Palavra<br/>(Trilhas & Estudos)"]
        T3["3. Altar<br/>(Oração, Vigília & Casal)"]
        T4["4. Cast<br/>(Episódios & Áudio)"]
        T5["5. Minha Carta<br/>(Caderno & Perfil)"]
    end

    T1 --> DEV["Sheet: Momento Diário<br/>(Áudio + ARA + Reflexão)"]
    T1 --> LIVE["Player Live / Quarta Vigília"]
    T1 --> SHORTS["Pílulas de Palavra (Cortes)"]

    T2 --> TRILHA["Detalhe da Trilha<br/>(Eles / Elas / Casais / Bíblia)"]
    TRILHA --> GUIA["Guia de Estudo + Versículos"]

    T3 --> VIG["Modo Quarta Vigília (03h)<br/>+ Cronômetro de Oração & Jejum"]
    T3 --> CASAL["Juntos no Altar (Pareado)<br/>Devocional Sinc. + Cartas Abertas"]
    T3 --> MURAL["Mural de Intercessão<br/>(Pedidos + 'Orei por você')"]

    T4 --> PLAYER["Player Híbrido Completo<br/>(Vídeo ↔ Só Áudio + Capítulos + Offline)"]
    PLAYER -.->|"Persistente em todas as abas"| MINI["Mini-Player Flutuante"]

    T5 --> CADERNO["Caderno 'Deus nosso centro'<br/>Anotações + Memórias de Betel"]
    T5 --> CONFIG["Preferências<br/>Perfil · Tema · Fonte A-/A+ · PIN"]
```

### Por que exatamente essas 5 abas?
1. **`Início`**: Responde em 2 segundos à pergunta *"O que há para mim hoje?"* (Live/Campanha atual + Momento Diário da sua trilha + Continuar ouvindo + Pílulas rápidas).
2. **`Palavra`**: Organiza o discipulado em **Trilhas claras** (*Dele para Eles*, *Dele para Elas*, *Juntos no Altar*, *Estudos Bíblicos*, *Planos de Batalha*).
3. **`Altar`** *(Posição central destacada!)*: Coloca a **oração e o lar no centro do app** — exatamente como *"Deus nosso centro ♥"*. Reúne **Quarta Vigília**, **Juntos no Altar (Casal)** e **Mural de Intercessão**.
4. **`Cast`**: O acervo completo em áudio e vídeo (Podcast #01 ao mais recente + Lives arquivadas + Downloads offline), com busca por tema ou versículo.
5. **`Minha Carta`**: O espaço pessoal de memória espiritual (anotações, versículos guardados, *Memórias de Betel*, troca de perfil/tema e acessibilidade).

---

## 2. Fluxos Críticos de UX (Passo a Passo)

### Fluxo A — Onboarding & Personalização Instantânea (Menos de 45 segundos)
1. **Tela de Abertura:** Símbolo dourado *Carta Aberta*, versículo Eclesiastes 4:12 e CTA *"Começar minha jornada"*.
2. **Seleção de Perfil (1 toque):** Três cartões grandes e táteis:
   - **Sou Homem** *(Caminhada com Rai — Dele para Eles)*
   - **Sou Mulher** *(Caminhada com Lu — Dele para Elas)*
   - **Somos um Casal** *(Caminhada com Rai & Lu — Juntos no Altar)*
3. **Convite do Cônjuge (Opcional, pulável com 1 toque):** Para quem escolheu *Casal* (ou casados nas trilhas individuais), oferece *"Conectar com meu cônjuge agora"* (gera código `CARTA-412` + botão WhatsApp) ou *"Fazer depois"*.
4. **Horário do Momento Diário:** Manhã (07h), Noite (21h) ou **Quarta Vigília (03h)**.
5. **Entrada direta na Home já personalizada** — sem exigir cadastro burocrático antes de experimentar valor (login solicitado apenas ao salvar anotações na nuvem ou parear casal).

---

### Fluxo B — Experiência "Juntos no Altar" (Casal Pareado)
```mermaid
sequenceDiagram
    participant M as Marido (App - Trilha Eles/Casal)
    participant S as Sincronização Carta Aberta
    participant E as Esposa (App - Trilha Elas/Casal)

    M->>S: Conclui o Momento Diário às 07:15
    S-->>E: Notificação delicada: "Seu esposo já leu a Palavra de hoje ♥"
    E->>S: Conclui o Momento Diário às 08:40
    S-->>M: Desbloqueia "Pergunta da Mesa" para a noite
    S-->>E: Desbloqueia "Pergunta da Mesa" para a noite
    Note over M,E: À noite, sentam juntos com a pergunta guiada<br/>(ex: "Onde posso te ouvir melhor esta semana?")
    E->>S: Envia uma "Carta Aberta de Honra" ao marido
    S-->>M: Entrega envelope lacrado no app ("Você recebeu uma Carta Aberta")
```
- **Privacidade absoluta:** Anotações do caderno pessoal (*Minha Carta*) e planos individuais de batalha (ex.: pureza) **nunca** são compartilhados automaticamente. O casal vê apenas o status do devocional conjunto, os alvos de oração da família e as *Cartas Abertas* explicitamente enviadas um ao outro.

---

### Fluxo C — Consumo de Episódio → Ação Espiritual (Zero Fricção)
1. Usuário toca em qualquer episódio (ex.: *PODCAST #22 — O que você tem feito com o ouro do Egito?*).
2. O **Player Híbrido** abre em tela cheia com alternância imediata **Vídeo ↔ Só Áudio**.
3. Enquanto ouve, o usuário pode rolar para baixo e ver:
   - **Capítulos do episódio** (ex.: `00:00 Introdução`, `14:20 O que é o Ouro do Egito?`, `38:10 Aplicação no lar`, `59:00 Oração final`).
   - **Versículos citados** (tocar abre o texto bíblico em um bottom sheet limpo sem pausar o áudio!).
4. Ao ouvir uma frase marcante, toca em **"Guardar na Minha Carta"**: o app captura o minuto exato (`28:14`), abre uma caixinha rápida para anotar o pensamento e salva com link direto de volta àquele segundo do áudio.
5. Ao minimizar o player, o **Mini-Player Flutuante** acompanha todas as abas (e continua tocando com a tela bloqueada no iOS/Android).

---

### Fluxo D — Modo Quarta Vigília (03:00 AM)
1. Usuário ativa o lembrete para a próxima vigília (*ex.: Sexta-feira, 03:00 — Lucas 4 e Quarta Vigília*).
2. Às 02:50, recebe uma notificação com toque suave e visual escuro automático (**Tema Quarta Vigília**).
3. Ao abrir o app, não encontra banners chamativos nem brilho branco forte: apenas um cartão sereno **"Entrar na Quarta Vigília"** (se for live) ou **"Iniciar 30 min de Oração Guiada"** (em dias sem live), com etapas calmas (*Silêncio e Adoração → Leitura de Lucas → Intercessão → Gratidão*).

---

## 3. Diretrizes de Usabilidade, Acessibilidade e Bem-Estar Digital

| Pilar UX | Implementação Concreta no App |
|---|---|
| **Acessibilidade Universal (20 a 65+ anos)** | Contraste mínimo WCAG AA/AAA em ambos os temas; áreas de toque mínimas de **48×48dp** (Android) / **44×44pt** (iOS); seletor de tamanho de letra (`A-` / `A+`) acessível direto nas telas de leitura; suporte completo a VoiceOver e TalkBack. |
| **Anti-Vício & Saúde Espiritual** | Sem *infinite scroll* infinito; cortes rápidos limitados a uma curadoria finita por tema; zero contadores de seguidores/likes; foco em levar o usuário **da tela para a Bíblia física, para a oração e para o diálogo real com o cônjuge**. |
| **Offline-First** | Devocionais da semana, caderno *Minha Carta* e episódios marcados para download funcionam sem internet (essencial no transporte, viagens ou retiros). |
| **Adaptação iOS e Android** | Respeito às convenções nativas: gestos de voltar por arraste (iOS) e botão/gesto voltar (Android), `safe-area` para notch/ilha dinâmica, controles de mídia na tela de bloqueio (MediaSession / NowPlaying) e suporte a Haptic Feedback sutil ao marcar *“Orei por você”* ou concluir um devocional. |
