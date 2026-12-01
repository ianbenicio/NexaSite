# Plano de execução — Página Serviços na escada de 4 níveis

**Data:** 2026-11-30 · **Sessão:** 7121bdc5 · **Projeto:** Nexa_Site · **Branch/commit:** main @ e9af94f

## 0. Sessão concorrente

Nenhuma. A sessão de 2026-11-30T12:18 é esta (handoff de serviços). As sessões de 23/11 e 29/11 estão encerradas. `git status`: limpo.

## 1. Enquadramento

**Objetivo:** reorganizar a /servicos (já no ar, hoje com 2 níveis e o Ciclo Nexa) na escada 0 Começar · 1 Organizar · 2 Implementar · 3 Acompanhar, e alinhar os nomes nas páginas que citam os programas.

**Restrições:**
- Sem preço (D-025).
- Página neutra: segue D-010 (nada de diagnóstico, problema, correção, erro, déficit).
- Não inventar serviço, número ou caso: todo texto sai do Portfólio v2, do addendum D-060 a D-069 e do Conteúdo do Site v1.
- Sem commit nem push sem pedido do Ian: push em main publica nexaie.com.br.

**Perfil do projeto:** domínio site institucional · stack Astro 5 estático · integrações nenhuma (formulário monta mailto) · UI sim · dados sensíveis não · fase AIOX implementação · complexidade SIMPLE.

**Dúvidas:**

| Dúvida | Resolvida? | Resposta |
|---|---|---|
| Ciclo Nexa na página | sim | A escada vira o eixo; as etapas do Ciclo viram o "como funciona" de N1 e N2. A etapa 0 passa a ser o N0. |
| Escopo | sim | /servicos completa. Nas outras páginas só os nomes mudam: Programa 1/2 vira Nível 1/2, Rotinas Ampliadas, e entra o workshop 10. |
| Blocos da home e do Sobre (princípio, faixa CIEB) | sim | Ficam para uma story separada, depois da aprovação dos textos. |
| Assinatura | sim | Só o título da /servicos usa o lema completo. A assinatura do Guia 4.1 não muda. |
| Homologação do Parecer no site (`CNE` em site.ts) | aberta | Fora desta story. Espera a conferência no DOU. |

## 2. Precedentes (Engram)

**Consultas:**

| Texto da consulta | Resultados | Relevância |
|---|---|---|
| reestruturar página de serviços de site Astro estático em níveis sem preço, vocabulário B2B vetado, redirecionamento de rotas, Nexa | 7 | 0,496–0,529 |

**Usados:**

| Nota | O que diz | Força (D10) | Pré-condição vale? | Efeito no plano |
|---|---|---|---|---|
| `nexa-nomes-dos-niveis` | Nomes dos níveis e produtos | registrada | sim (aprovada hoje) | Nomes usados na página |
| `nexa-leitura-prontidao-hibrida` | Fase 1: 4 partes e 2–3 perguntas de exemplo, sem formulário | registrada | sim | N0 na página sem formulário |
| `nexa-n1-orientar-aprovado` · `nexa-n2-implementar-aprovado` | Conteúdo de N1 e N2 | registrada | sim | Entregas por nível |

**Descartados:** `nexa-site-dom-nio-…` — fala do domínio antigo · `nexa-fundacoes-via-osc-…` — não vai para o site · `fezinha-…` — outro projeto.

## 3. Plano preliminar

**Workflow AIOX:** SDC em modo YOLO. É uma alteração de conteúdo e layout numa página que já existe, sem backend.

**Unidades de sessão (D9):**

| # | Unidade | Executor | Entrega | Critério | Limite |
|---|---|---|---|---|---|
| 1 | Story 1.1 | @sm (esta sessão) | `docs/stories/1.1.servicos-escada-4-niveis.story.md` | Ian aprova | — |
| 2 | Implementação | @dev (sessão nova, contexto limpo) | Arquivos da File List, sem commit | Critérios de aceitação da story | ~180k |
| 3 | Story 1.2: home e Sobre | @sm | Story nova | Depois que os textos forem aprovados | — |

**Verificações:**

| Entrega | Como provar |
|---|---|
| Build | `npm run build` sem erro |
| Sem preço | `grep -rn "R\$" src/` não encontra nada novo |
| D-010 | grep das palavras vetadas em `servicos.astro` e `escolas-particulares.astro` |
| Visual | Preview em desktop e mobile, com screenshot |

**Riscos:**
- A página fica longa. Mitigação: o N0 é a única seção detalhada; N1 a N3 ficam em cartões com o "como funciona".
- Texto de nível pode vazar regra interna (contagem da régua com evidência, atalho de entrada da D-069). Mitigação: a story lista o que fica interno.

## 4. Custo da Fase 0

Sessão longa, já compactada 2 vezes. Contexto alto: a implementação vai para uma sessão nova. Uma chamada ao Engram (deep, sem síntese).

## 5. Aprovação

**Aprovado:** pendente · **Por:** Ian · **Ajustes pedidos:** —
