# 03. Identidade Visual & Design System — Carta Aberta

> **Conceito Criativo:** *“Pergaminho, Estúdio & Três Dobras”*  
> Uma identidade visual que respeita e eleva as duas atmosferas reais que Rai e Lu já construíram organicamente no YouTube e no Instagram: o **calor acolhedor do pergaminho, da Bíblia aberta e do café à mesa** (Temporada 3 e capa do Podcast #22) e a **profundidade reverente do estúdio escuro e da Quarta Vigília às 03h da manhã**.

---

## 1. Essência da Marca & Simbologia

### 1.1. O Símbolo (Logomarca Oficial do App)
O símbolo do aplicativo **Carta Aberta** une **4 camadas de significado bíblico e afetivo** em um traço limpo, elegante e reconhecível mesmo em 24×24 px (ícone de notificação) ou 1024×1024 px (App Store / Google Play):

1. **Envelope / Carta Aberta:** A aba superior aberta formando um “V” suave remete à transparência de coração, conversa franca e carta epistolar (como as cartas do Novo Testamento).
2. **Bíblia Aberta:** As duas páginas simétricas surgindo de dentro do envelope mostram que toda conversa do ministério nasce da Palavra.
3. **Cordão de Três Dobras (Eclesiastes 4:12):** Na base/lombada do símbolo, três filamentos curvos entrelaçados — representando o **Homem**, a **Mulher** e **Deus no centro**.
4. **Centelha / Pena de Luz:** Um pequeno traço vertical de luz/pena no centro superior, simbolizando a direção do Espírito Santo (*“Deus nosso centro ♥”*).

### 1.2. Ícone do Aplicativo (iOS & Android)
- **Versão Principal (App Icon):** Fundo em **Azul-Noite de Estúdio (`#151C26`)** com sutil vinheta quente no centro e o símbolo **Carta Aberta** em **Ouro do Altar (`#D4A85F`)** — destaca-se imediatamente na tela inicial do celular ao lado de outros apps, com ar nobre, atemporal e acolhedor.
- **Versão Alternativa (Seleção do Usuário no App):** Fundo **Linho Pergaminho (`#FAF6F0`)** com símbolo em **Café Torrado (`#2C1E16`)** e acento em **Ouro Acácia (`#8C5A2B`)**.

---

## 2. Sistema de Cores (Dual-Theme: *Pergaminho Vivo* & *Quarta Vigília*)

A paleta foge completamente dos clichês datados (nada de azul genérico corporativo, roxo neon de balada ou rosa infantilizado). Cada cor foi extraída da simbologia bíblica e da fotografia real do projeto.

### 2.1. Tema Claro — **“Pergaminho Vivo”** *(Padrão Diurno)*
Inspirado nas artes da Temporada 3, na capa de pergaminho/pena do Podcast #22 e na luz natural da manhã sobre uma Bíblia aberta.

| Token Semântico | Nome Editorial | HEX | Uso Principal |
|---|---|---|---|
| `--bg-canvas` | **Linho Pergaminho** | `#FAF6F0` | Fundo geral das telas (conforto ocular prolongado na leitura bíblica) |
| `--bg-surface` | **Papel Algodão** | `#FFFFFF` | Cards elevados, sheets, modais e barra de navegação |
| `--bg-warm` | **Areia da Mesa** | `#F2EAE0` | Superfícies secundárias, caixas de versículo, inputs e pílulas |
| `--border-subtle` | **Fibra Suave** | `#E6DACA` | Divisores delicados e bordas de cards (1px) |
| `--text-primary` | **Café Torrado** | `#231A14` | Títulos, corpo de texto principal (contraste > 13:1 sobre Linho) |
| `--text-secondary` | **Terra Sépia** | `#645448` | Subtítulos, metadados, datas, durações (contraste > 6.5:1 — WCAG AA+) |
| `--text-muted` | **Cinza Pergaminho** | `#8D7D70` | Placeholders, rótulos discretos |
| `--brand-primary` | **Ouro Acácia** | `#8C5A2B` | Botões primários (CTA), links ativos, aba selecionada |
| `--brand-primary-hover` | **Cedro Queimado** | `#734820` | Estado pressed/hover de CTAs |
| `--brand-gold` | **Ouro do Altar** | `#C89B54` | Selos especiais, destaques de aliança, borda de versículos |

### 2.2. Tema Escuro — **“Quarta Vigília”** *(Automático das 22h às 05h ou manual)*
Inspirado na espuma acústica escura do estúdio do podcast e na arte preta/dourada da live *“Buscando Deus na Madrugada — Lucas 4 e Quarta Vigília (03:00)”*. Ideal para quem ora na madrugada sem cansar os olhos.

| Token Semântico | Nome Editorial | HEX | Uso Principal |
|---|---|---|---|
| `--bg-canvas` | **Noite da Vigília** | `#0F141B` | Fundo principal noturno (azul-carvão profundo, sem preto estourado) |
| `--bg-surface` | **Estúdio Ardósia** | `#18202B` | Cards e contêineres principais |
| `--bg-warm` | **Mesa Noturna** | `#212B38` | Caixas de destaque, inputs e blocos de citação |
| `--border-subtle` | **Linha Sombria** | `#2B3748` | Bordas e separadores sutis |
| `--text-primary` | **Pergaminho Lunar** | `#F4EDE4` | Texto principal quente (evita branco puro ofuscante às 03h) |
| `--text-secondary` | **Cinza Aconchego** | `#ABA196` | Textos de apoio e metadados |
| `--brand-primary` | **Luz de Vela** | `#D4A85F` | CTAs primários, ícones ativos e barra de progresso do áudio |
| `--brand-gold` | **Âmbar da Madrugada** | `#E5C07B` | Acentos de destaque, ícones de vigília |

### 2.3. Paleta Semântica das Trilhas Ministeriais
Cores maduras, harmônicas entre si e sem estereótipos artificiais, permitindo reconhecimento instantâneo da trilha no card, badge e cabeçalho:

| Trilha / Ministério | Cor Principal (Claro) | Fundo Suave (Claro) | Cor Principal (Escuro) | Significado & Atmosfera |
|---|---|---|---|---|
| **Dele para Eles (Rai — Homens)** | `#2C4A5C` *(Petróleo Cedro)* | `#E8EFF3` | `#74A8C4` | Firmeza, serenidade, liderança servidora, discernimento |
| **Dele para Elas (Lu — Mulheres)** | `#A35750` *(Terracota Rosé)* | `#F6EAE8` | `#DF958E` | Graça, calor humano, elegância, acolhimento maduro |
| **Juntos no Altar (Casais — Rai & Lu)** | `#9B6A2F` *(Ouro Três Dobras)* | `#F5ECDE` | `#E0B46C` | Aliança, honra, luz sobre a mesa do lar |
| **Oração & Quarta Vigília** | `#516347` *(Oliveira Getsêmani)* | `#EBF0E8` | `#91AC82` | Paz profunda, vigília, intercessão, descanso em Deus |
| **Ao Vivo Agora (Live)** | `#C0392B` *(Rubi Alerta)* | `#FCECEB` | `#EE6B60` | Indicador pulsante exclusivo para transmissões ao vivo |

---

## 3. Sistema Tipográfico (Editorial + Legibilidade Mobile)

Uma das maiores marcas visuais da Temporada 3 do Carta Aberta Cast é o encontro entre **serifa clássica**, **sans-serif limpa** e **toque manuscrito**. O Design System traduz isso com precisão técnica para telas Android e iOS:

| Papel | Família Tipográfica | Pesos | Uso no Aplicativo |
|---|---|---|---|
| **Display & Palavra** | **`Cormorant Garamond`** *(fallback: Georgia, serif)* | Medium (500), SemiBold (600), Italic | Títulos de tela nobres, nome de séries (*Filho, Não Escravo*), versículos bíblicos em destaque e títulos das *Cartas Abertas*. |
| **Interface & Leitura (UI)** | **`Plus Jakarta Sans`** *(fallback: Inter, system-ui)* | Regular (400), Medium (500), SemiBold (600), Bold (700) | Toda a navegação, botões, descrições, tempo de áudio, corpo de devocionais e perguntas de estudo. Excelente legibilidade em tamanhos pequenos e grandes. |
| **Assinatura Afetiva** | **`Caveat`** *(uso cirúrgico e raro)* | Medium (500), SemiBold (600) | Exclusiva para a assinatura *"Deus nosso centro ♥"*, saudação manuscrita no caderno *Minha Carta* e dedicatória nas *Cartas Abertas do Casal*. Nunca usar em parágrafos longos! |

### Escala Tipográfica Mobile (Base 16px + Acessibilidade Dinâmica)
- **Display Hero:** `28px / 1.18` — `Cormorant Garamond 600` (Títulos de devocional/série)
- **Screen Title (H1):** `24px / 1.22` — `Cormorant Garamond 600`
- **Section Heading (H2):** `18px / 1.30` — `Plus Jakarta Sans 700` (tracking `-0.01em`)
- **Card Title (H3):** `15px / 1.35` — `Plus Jakarta Sans 600`
- **Versículo em Destaque:** `19px / 1.50` — `Cormorant Garamond Italic 500` *(escalável pelo usuário em 3 níveis: Normal / Grande / Extra Grande)*
- **Body / Leitura:** `15px / 1.60` — `Plus Jakarta Sans 400`
- **Caption / Meta:** `12px / 1.40` — `Plus Jakarta Sans 500`
- **Micro Badge / Label:** `11px / 1.20` — `Plus Jakarta Sans 700` (uppercase, tracking `+0.06em`)

---

## 4. Layout, Espaçamento, Formas e Elevação

- **Grid Base:** Múltiplos de **4px** (margem lateral padrão de **20px** nas telas mobile para respiro editorial — nada apertado ou poluído).
- **Raios de Borda (Border Radius):**
  - Cards principais e players: **`20px`** (suave, acolhedor, orgânico).
  - Cards secundários / itens de lista / inputs: **`14px`**.
  - Botões primários e pills de filtro: **`999px`** (totalmente arredondados) ou **`14px`** em ações de bloco completo.
  - Miniaturas de vídeo/áudio: **`12px`**.
- **Elevação e Profundidade:**
  - Preferência por **bordas sutis (`1px solid var(--border-subtle)`) + sombras quentes muito leves** (`0 8px 24px rgba(35, 26, 20, 0.06)` no modo Claro), evitando sombras pretas duras.
  - Mini-player flutuante e barra inferior com leve efeito translúcido (`backdrop-filter: blur(16px)`).
- **Iconografia:**
  - Estilo **linear orgânico** com espessura uniforme (`stroke-width: 1.75px`), terminações arredondadas (`linecap: round`, `linejoin: round`), preenchendo com cor sólida apenas no estado ativo da aba selecionada.
  - Conjunto próprio sugerido: Bíblia aberta, envelope/carta, microfone de estúdio, chama/vela da vigília, cordão/aliança entrelaçada, pena de escrita, mãos em oração.

---

## 5. Direção Fotográfica e Capas Padronizadas

Para eliminar a inconsistência visual atual entre vídeos antigos e novos:
- **Capas de Episódios do Cast:** Fotografia natural do estúdio (Rai, Lu ou convidados) com gradiente suave na base (`rgba(15,20,27,0.85)`) + badge discreta no canto superior com a cor da Trilha (*Dele para Eles*, *Dele para Elas*, *Casais*) + título em `Cormorant Garamond` limpo.
- **Capas de Devocionais e Oração:** Textura sutil de linho/papel ou fotografia de luz natural (mesa de madeira, café, Bíblia aberta, amanhecer ou vela acesa na madrugada).
- **Zero poluição de texto nas miniaturas:** As informações de duração, número do episódio e progresso vivem na UI do app, deixando as imagens respirarem.

---

## 6. Tom de Voz & Microcopy da Interface

O texto dentro dos botões, mensagens vazias e notificações deve soar como o **Rai e a Lu falando pessoalmente com um amigo à mesa**:

| Contexto | ❌ Evitar (Genérico / Corporativo) | ✅ Usar (Voz do Carta Aberta) |
|---|---|---|
| **Boas-vindas** | “Bem-vindo ao app. Configure seu perfil.” | “A mesa está posta. Como podemos caminhar com você hoje?” |
| **Lembrete da Vigília** | “Alerta! Live começando em 15 minutos!” | “Quarta Vigília às 03h • Buscando a Deus na madrugada com Rai & Lu.” |
| **Retorno após dias fora** | “Você perdeu sua ofensiva de 5 dias!” | “Que bom ter você de volta. A graça se renova hoje — vamos abrir a Palavra?” |
| **Botão de Intercessão** | “Curtir pedido” | “Orei por você” |
| **Caderno vazio** | “Nenhum registro encontrado.” | “Sua carta começa aqui. Guarde o que Deus falou ao seu coração hoje.” |
| **Devocional concluído** | “Tarefa completada! +10 XP” | “Momento registrado. Que essa Palavra frutifique no seu lar hoje.” |
