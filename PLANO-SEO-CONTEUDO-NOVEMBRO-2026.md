# Plano editorial e SEO local — LaCari (30/11/2026)

## Escopo implementado nesta branch
- Seção de descoberta de conteúdo e ferramentas na página inicial, vinculando páginas de maior intenção comercial.
- Guia interativo de assuntos odontológicos, sem coleta de dados pessoais, estimativa de preço ou diagnóstico remoto.
- Quatro artigos originais: fatores de preço de implante em Itaquera; sensibilidade no frio; protetor bucal em esportes; organização de comprovantes odontológicos no Imposto de Renda.
- Cards no índice do blog e cinco novas URLs no sitemap.

## Estratégia de palavras-chave
Priorizar pesquisas locais e com intenção de atendimento: dentista em Itaquera, clínica odontológica Itaquera, implante dentário Itaquera, clareamento dental Itaquera, aparelho ortodôntico Itaquera, tratamento de canal Itaquera, dentista infantil Itaquera. As páginas específicas desses serviços já existem no repositório, e não foram duplicadas.

Conteúdo informativo de apoio: por que dentes ficam sensíveis no frio; custos de implantes; protetor bucal; despesas odontológicas no IR. **Não utilizar** expressões como "dólar hoje", "tradutor", "jogos de hoje" ou "Meu INSS" desconectadas de temas odontológicos. Volume elevado da palavra genérica não implica tráfego qualificado para a clínica.

## Validações antes de integrar à main
1. Revisão formal de todos os novos artigos pela Dra. Tamara. Marcar a revisão como concluída somente após confirmação real.
2. Conferir endereço, telefone, horário, informações profissionais e conteúdo tributário com fontes oficiais atuais.
3. Executar `python scripts/audit-site.py`, `node --check assets/js/ferramentas.js`, `node --test tests/tracking-events.test.cjs` e validar visualmente em desktop e mobile.
4. Testar os links internos, formulário do WhatsApp e acesso por teclado ao guia interativo.
5. Validar os eventos do Google Tag Manager no Preview e GA4 DebugView, sem afirmar que cliques são consultas confirmadas.

## Evoluções recomendadas
- Consultar Search Console (últimos 3 meses versus período anterior) para descobrir consultas reais que já geram impressões e priorizar posições 5–20.
- Criar conteúdos sobre custos de canal, facetas e aparelho somente após pesquisa de intenção e revisão clínica.
- Manter perfis de empresa e informações NAP coerentes, solicitar avaliações sem contrapartida e monitorar desempenho local.
- Não automatizar publicação de conteúdo de saúde sem revisão humana.

## Publicação
A branch não altera o site publicado enquanto o pull request não for integrado à `main`. Após integrar, acompanhar GitHub Pages, sitemap e indexação pelo Search Console.
