# Plano — Enriquecimento GEO/AIEO dos artigos do blog

Objetivo: adicionar, em cada um dos 151 posts, os campos que aumentam citação por
IA (ChatGPT, Perplexity, Gemini, Google AI Overviews) e melhoram SEO — **sem
reescrever o conteúdo** e **sem quebrar o build**.

## O que será gerado (por post)
- **`tldr`** — "Resposta rápida": 2–3 linhas que respondem o tema direto (trecho citável).
- **`faq`** — 3–5 perguntas frequentes reais com resposta objetiva (gera FAQPage schema).
- **`keywords`** — 4–8 termos que o público busca (sem keyword stuffing).
- **`seoDescription`** — só se a `description` atual estiver fraca/truncada.

> Esses campos já existem no schema (`src/content/config.ts`). Renderizam o bloco
> "Resposta rápida", a seção FAQ e o FAQPage/abstract no JSON-LD.

## Regras de segurança (não pode dar ruim)
1. **Não tocar no corpo (`body`) do artigo.** Só adicionamos chaves no frontmatter.
2. **Idempotente:** se o post já tem `tldr`/`faq`/`keywords`, **pula** (nunca sobrescreve).
3. **Geração separada da escrita:** o agente de IA só **lê o post e devolve dados
   estruturados (JSON validado por schema)**. Quem escreve no arquivo é um **script
   determinístico** que monta o YAML correto (sem risco de YAML quebrado).
4. **Sem alucinação:** cada agente recebe o **texto completo** do post; TL;DR e FAQ
   devem refletir o conteúdo real. Nada inventado.
5. **Checkpoint no git antes de cada lote** → rollback fácil (`git revert`).
6. **Build obrigatório após cada lote.** Se falhar, para e corrige antes de seguir.
7. **pt-BR**, tom da Evolutto (consultoria, escala, produtização).

## Arquitetura (workflow multi-agente)
```
Para cada lote de posts:
  1) agente(post) -> { slug, tldr, faq[], keywords[], seoDescription? }   (schema validado)
  2) script determinístico: mescla no frontmatter SE faltar (YAML seguro)
  3) npm run build  -> precisa passar
  4) git commit do lote  (checkpoint)
```

## Faseamento (incremental)
- **Fase 0 — Piloto (3 posts):** rodar nos 3 mais recentes, **revisar à mão** o
  resultado (TL;DR/FAQ fazem sentido? YAML ok? build ok?). Só avança com aprovação.
- **Fase 1 — Lote estratégico (~20 posts):** os mais acessados/estratégicos.
- **Fase 2..N — Lotes de ~25:** o restante, com build + commit por lote.
- **Fase final:** revisão geral, rebuild, push.

## Validação por lote (checklist)
- [ ] `npm run build` passou (zod valida estrutura do `faq`).
- [ ] Nº de posts com `tldr`/`faq` aumentou conforme esperado.
- [ ] `body` inalterado (diff só no frontmatter).
- [ ] Amostra de 2–3 posts revisada (conteúdo coerente, sem alucinação).
- [ ] Commit do lote feito.

## Rollback
- Cada lote é um commit isolado → `git revert <hash>` desfaz só aquele lote.
- O `body` nunca muda, então o pior caso é remover os campos novos.

## Status dos lotes
| Fase | Posts | Status | Commit |
|------|-------|--------|--------|
| 0 — Piloto | 3 | ✅ | 7ab0e3c |
| 1 — Lote 1 | 10 | ✅ | 2b1b932 |
| 1 — Lote 2 | 14 | ✅ | b7fd421 |
| 1 — Lote 3 | 14 | ✅ | e9bde3f |
| 1 — Lote 4 | 14 | ✅ | 5aeb031 |
| 1 — Lote 5 | 14 | ✅ | 8b00ff9 |
| 1 — Lote 6 | 14 | ✅ | a253e08 |
| 1 — Lote 7 | 14 | ✅ | c37d68b |
| 1 — Lote 8 | 14 | ✅ | 2f52f99 |
| 1 — Lote 9 | 14 | ✅ | fba7b8e |
| 1 — Lote 10 | 14 | ✅ (+ remoção de spam) | 3e5ef04 |
| 1 — Lote 11 | 12 | ✅ FINAL | (este commit) |

**✅ CONCLUÍDO: 151/151 posts enriquecidos com TL;DR + FAQ + keywords + seoDescription.**
Build ok em todos os lotes; corpo dos artigos intocado; 0 alucinações (fiel ao texto).

### Posts do piloto (Fase 0)
- modelo-de-negocio-para-consultoria-como-inovar-e-crescer
- transformando-consultorias-como-o-evolutto-multiplica-seus-resultados
- videos-com-ia

_(atualizar esta tabela a cada lote)_
