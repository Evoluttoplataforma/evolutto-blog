# Painel de conteúdo (Decap CMS)

O painel fica em **`https://blog.evolutto.com/admin/`**. Ele edita os artigos em
`src/content/posts/` direto pelo GitHub (cada publicação vira um commit → o
Cloudflare Pages reconstrói o blog sozinho).

## Falta 1 passo: OAuth com o GitHub

O Decap precisa autenticar o editor no GitHub. No Cloudflare (sem Netlify), use
um pequeno **OAuth proxy** (Cloudflare Worker). Passo a passo:

1. **GitHub → Settings → Developer settings → OAuth Apps → New OAuth App**
   - Homepage URL: `https://blog.evolutto.com`
   - Authorization callback URL: `https://SEU-OAUTH-WORKER.workers.dev/callback`
   - Guarde o **Client ID** e gere um **Client Secret**.

2. **Deploy do worker de OAuth** (ex.: o projeto open-source
   `https://github.com/sterlingwes/decap-proxy` ou similar). Configure as
   variáveis `GITHUB_CLIENT_ID` e `GITHUB_CLIENT_SECRET`.

3. Em **`public/admin/config.yml`**, troque
   `base_url: https://SEU-OAUTH-WORKER.workers.dev` pela URL real do worker.

4. Dê acesso de escrita ao repositório `Evoluttoplataforma/evolutto-blog` para
   quem vai publicar.

Pronto: o time acessa `/admin`, escreve o artigo, clica em **Publish** e o post
vai pro ar automaticamente.

> Dica: enquanto o OAuth não estiver configurado, dá para editar os artigos
> direto pelo GitHub (arquivos `.md` em `src/content/posts/`).
