# 05. Guia Completo — GitHub & Hospedagem na VPS (Carta Aberta)

Este guia mostra como subir o projeto **Carta Aberta** para o **GitHub**, manter as atualizações organizadas e hospedar tudo na sua **VPS** para testar pelo computador e pelo celular (Android e iOS).

Ao publicar na VPS, você terá **3 endereços prontos no ar**:
- **`https://seudominio.com/`** → **Aplicativo Carta Aberta** (Animação de abertura → Login → Onboarding → 5 abas completas)
- **`https://seudominio.com/admin`** → **Painel Administrativo do Rai & Lu** (devocionais, YouTube importer, lives e notificações livres)
- **`https://seudominio.com/prototype`** → **Protótipo Interativo & Brandbook Visual**

---

## Parte 1 — Subir o Projeto no GitHub

O repositório Git local em `c:\CartaAberta` já está configurado com `.gitignore` (ignorando `node_modules/`, `.expo/` e arquivos temporários).

### Opção A — Criar e subir direto pelo Terminal com GitHub CLI (`gh`) *(1 minuto)*
No PowerShell em `c:\CartaAberta`:

```powershell
cd c:\CartaAberta
gh auth login
gh repo create carta-aberta --private --source=. --remote=origin --push
```
*(Se quiser deixar público, troque `--private` por `--public`.)*

### Opção B — Criando o repositório pelo site do GitHub
1. Acesse [github.com/new](https://github.com/new), crie um repositório chamado **`carta-aberta`** (sem marcar README nem `.gitignore`).
2. No PowerShell em `c:\CartaAberta`, conecte e envie:

```powershell
cd c:\CartaAberta
git remote add origin https://github.com/SEU_USUARIO/carta-aberta.git
git push -u origin main
```

### Como enviar novas atualizações depois (dia a dia)
Sempre que fizermos melhorias no aplicativo ou painel:

```powershell
cd c:\CartaAberta
git add .
git commit -m "Descreva a melhoria feita"
git push
```

---

## Parte 2 — Hospedar na sua VPS

Escolha o método que melhor combina com a sua VPS:

### Método 1 — Com Docker / Docker Compose *(Recomendado — funciona em qualquer VPS, EasyPanel, Coolify ou Portainer)*

1. Acesse sua VPS via SSH:
   ```bash
   ssh root@IP_DA_SUA_VPS
   ```
2. Clone seu repositório do GitHub:
   ```bash
   git clone https://github.com/SEU_USUARIO/carta-aberta.git /opt/carta-aberta
   cd /opt/carta-aberta
   ```
3. Suba o container (faz o build automático do Expo Web + Nginx):
   ```bash
   docker compose up -d --build
   ```
4. Acesse no navegador ou celular:
   - App: `http://IP_DA_SUA_VPS:8080/`
   - Painel Rai & Lu: `http://IP_DA_SUA_VPS:8080/admin`
   - Brandbook: `http://IP_DA_SUA_VPS:8080/prototype`

**Para atualizar na VPS depois de um `git push`:**
```bash
cd /opt/carta-aberta
git pull origin main
docker compose up -d --build
```

> **Usando EasyPanel / Coolify / Portainer?** Basta apontar o serviço para o seu repositório do GitHub usando o **`Dockerfile`** na raiz, porta interna **`80`**, e habilitar o domínio com HTTPS automático!

---

### Método 2 — Nginx Nativo na VPS Ubuntu/Debian (sem Docker)

1. Na VPS, instale Node 20 e Nginx (se ainda não tiver):
   ```bash
   sudo apt update && sudo apt install -y nginx git curl
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt install -y nodejs
   ```
2. Clone o repositório:
   ```bash
   sudo mkdir -p /opt && sudo chown $USER:$USER /opt
   git clone https://github.com/SEU_USUARIO/carta-aberta.git /opt/carta-aberta
   cd /opt/carta-aberta
   ```
3. Configure o Nginx usando o modelo pronto:
   ```bash
   sudo cp deploy/nginx-vps-host.conf /etc/nginx/sites-available/carta-aberta
   sudo nano /etc/nginx/sites-available/carta-aberta   # troque app.seudominio.com.br
   sudo ln -sf /etc/nginx/sites-available/carta-aberta /etc/nginx/sites-enabled/
   ```
4. Execute o script de build e publicação:
   ```bash
   bash deploy/deploy-vps.sh
   ```
5. Ative HTTPS gratuito (SSL Let's Encrypt):
   ```bash
   sudo apt install -y certbot python3-certbot-nginx
   sudo certbot --nginx -d app.seudominio.com.br
   ```

**Para atualizar sempre que subir código no GitHub:**
```bash
cd /opt/carta-aberta && bash deploy/deploy-vps.sh
```

---

## Parte 3 — Testar no Celular como Aplicativo (Android e iOS)

Assim que estiver no ar na sua VPS com HTTPS:
- **No iPhone (Safari):** abra o link → toque no botão **Compartilhar** → **Adicionar à Tela de Início**.
- **No Android (Chrome):** abra o link → menu **⋮** → **Adicionar à tela inicial / Instalar app**.

Assim o **Rai e a Lu** já conseguem abrir o **Carta Aberta** direto do ícone na tela do celular deles e testar cada tela, animação de abertura, Login, Cast e Painel Admin antes mesmo da publicação na Google Play e App Store!
