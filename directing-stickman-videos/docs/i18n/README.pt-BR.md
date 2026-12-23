[🇺🇸 EN](../../README.md) · [🇨🇳 简中](README.zh-CN.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [🇫🇷 FR](README.fr.md) · [**🇧🇷 PT-BR**](README.pt-BR.md) · [🇹🇷 TR](README.tr.md) · [🇮🇩 ID](README.id.md) · [🇪🇸 ES](README.es.md)

# 🎬 Stickman Video Director

Animações de boneco-palito para canais dark/sem rosto: uma mensagem ao agente → aprove roteiro e prévia → vídeo pronto com roteiro, locução, legendas e som, em um de 20 estilos testados. Para Claude Code e Codex; qualquer agente que leia/grave arquivos e execute comandos serve, com resultados conforme modelo e ferramentas — boa capacidade de programação mais se aproxima das amostras. Sem After Effects nem assinatura SaaS pelo Skill.

Upstream: [github.com/doorlessai/stickman-video-director](https://github.com/doorlessai/stickman-video-director) · [Guia no X](https://x.com/AveryRunsAI/status/2124444676937621723) · licença MIT (ver abaixo). Nesta cópia instalada, `../../SKILL.md` e `../../references/` trazem as instruções executáveis por estilo; este README é a visão geral e o índice de estilos.

<a id="creation-modes"></a>

## Dois modos de criação

Comece de uma ideia, artigo, link ou roteiro completo. Os dois modos fazem vídeos curtos ou longos, `16:9` ou `9:16`, com legendas, locução, música e efeitos configuráveis por estilo.

### A · Model Engine

Prompts e storyboards vão a um modelo de geração de vídeo, que produz clipes fluidos direto: movimento natural, iluminação cinematográfica, dinâmica viva. Ideal para quem tem acesso a geração de vídeo (Google Flow, API acessível ou modelo local auto-hospedado) e quer impacto visual em vídeo curto.

- Fluxo: confirme roteiro e estilo, receba prompts por cena e gere os clipes manualmente ou deixe o agente operar um navegador para gerar, unir as cenas e cuidar de legendas e áudio.
- Entrega: roteiro do storyboard + prompts por cena + (arquivo de vídeo completo).
- Custo: consome créditos/pontos de geração de vídeo; vídeos mais longos aumentam muito o custo e as novas tentativas.
- As amostras atuais do A foram feitas com o [Google Flow](https://flow.google.com/); outra plataforma pode substituir. Antes de pedir produção automática, confirme conta conectada e créditos disponíveis.
- Consistência depende do texto-para-vídeo: para penteado, roupa ou traços complexos difíceis de reproduzir só com texto, adicione uma imagem de referência do personagem e continue usando-a nos clipes seguintes.

### B · Code Engine

Elementos visuais em camadas são gerados primeiro; depois código anima, compõe e renderiza localmente: personagens consistentes e elementos reutilizáveis, ritmo preciso na linha do tempo, controle de layout e ajustes locais fáceis. Ideal para aproveitar a cota de programação do Codex ou Claude Code sem pagar créditos de modelo de vídeo.

- Fluxo: confirme o roteiro e uma amostra de 20 s no estilo escolhido; o agente cuida da preparação dos elementos, do código, das animações, legendas, áudio e renderização local.
- Entrega: biblioteca de elementos em camadas (personagens/cenas/objetos) + arquivo de vídeo completo.
- Custo: sem créditos de modelo de vídeo; renderiza localmente com a cota de agente existente e ferramentas básicas de imagem e síntese de voz.
- As amostras do B foram feitas com Codex: o modelo de imagem integrado `gpt-image-2` gerou os elementos e o código animou as camadas. Outro modelo de imagem pode ser escolhido; no Codex não é preciso API de imagens separada. Antes da produção automática, o agente precisa ler/gravar arquivos, executar comandos no terminal e ter as ferramentas configuradas.
- Elementos do personagem são criados antes da produção e reutilizados entre cenas, mantendo a aparência relativamente estável.
- Nomes nas legendas das amostras (Bodi, Fola, Brian, Claire, The Pharaoh 3, Myrrdin) são as vozes sintetizadas daqueles vídeos; qualquer voz pode ser escolhida.

<a id="quick-start"></a>

## 🧭 Comece a usar

### 1. Instale o Skill

No primeiro uso, o assistente verifica a configuração necessária e explica o que falta e como resolver:

```text
Instale este Skill:
https://github.com/doorlessai/stickman-video-director

Após a instalação, leia SKILL.md e me avise que está pronto.
```

Instalação manual (ou se a instalação exceder o tempo limite): `../../references/installation-troubleshooting.md` nesta cópia (upstream: `skills/directing-stickman-videos/references/installation-troubleshooting.md`).

### 2. Escolha o estilo e o modo

**A · Model Engine** — adapte este prompt:

```text
Use o motor de modelos (modo A) para transformar o tema ou texto abaixo em um vídeo stickman:
[Informe um tema, cole um texto ou simplesmente descreva sua ideia]

Requisitos: horizontal 16:9, estilo A3 “Cavernas pré-históricas”, começando com 30 segundos.

Primeiro, apresente a estrutura da história, a direção sonora e o storyboard;
após minha aprovação, forneça prompts de geração de vídeo que possam ser usados de forma independente para cada trecho.
```

Após aprovar o storyboard, gere manualmente ou deixe o agente gerar pelo navegador: teste em baixa resolução primeiro; aprovado, ele continua produção e edição. Clipe gerado é material de edição, não necessariamente um plano único — duração conforme história e modelo; clipes podem ser aparados, divididos e combinados. Google Flow é o recomendado para se aproximar dos exemplos; primeiro vídeo: [tutorial no X](https://x.com/AveryRunsAI/status/2124444676937621723?a=ONRkcoLggSVni_b78rQ&s=20).

**B · Code Engine** — adapte este prompt:

```text
Use o motor de código (modo B) para transformar o tema ou artigo abaixo em um vídeo stickman atraente:
[Cole um texto longo, uma notícia ou um link, ou descreva o tema desejado]

Requisitos: horizontal 16:9, duração de 8 minutos, estilo B1 “Traço minimalista”, com narração, legendas e efeitos sonoros.

Primeiro, verifique o ambiente local de geração de imagens e composição de vídeo e apresente o roteiro completo e uma amostra com áudio dos primeiros 20 segundos;
após minha aprovação, conclua automaticamente a preparação dos elementos, a escrita do código e a renderização local de todo o vídeo e entregue diretamente o vídeo completo.
```

Após aprovar roteiro e amostra de 20 s, o agente prepara elementos, animações, legendas e áudio conforme o estilo, renderiza o vídeo completo localmente e fornece uma prévia. Para ajustes pontuais, peça para ajustar só o trecho correspondente, preservando as partes aprovadas.

### 3. Miniatura e textos de publicação

Com o vídeo final aprovado, peça em uma frase (detalhes no kit abaixo):

```text
Gere uma miniatura e os textos de publicação para o vídeo anterior, mantendo o estilo aprovado.
```

<a id="style-gallery"></a>

## Índice de estilos

Descrições completas, títulos de exemplo, GIFs de prévia e links de vídeos de amostra de cada estilo estão em `../../README.pt-BR-style-gallery.md` (ver Detail Files). As contagens de inscritos são os números do README upstream para os canais que inspiraram cada estilo.

<a id="a-styles"></a>

### A · Estilos Model Engine

- **A1 Preto e branco clássico** — tinta preta no branco (A1.1) ou branco no preto (A1.2), pontos de cor no essencial, metáforas visuais (ansiedade como gaiola, atenção como bateria acabando). Ciência, psicologia, desenvolvimento pessoal, negócios.
- **A2 Pop moderno** — gorro vermelho, camiseta amarela. A2.1 Tecnologia minimalista: espaço branco, interfaces de vidro, brilho ciano. A2.2 Narrativa colorida: cenários ricos, profundidade, luz expressiva. Ferramentas de IA, tecnologia, tutoriais, crescimento pessoal, cotidiano, aventuras.
- **A3 Cavernas pré-históricas** — inspirado em [@Zenn0009](https://www.youtube.com/@Zenn0009) (200 mil inscritos). Traços rústicos, tons terrosos, fogueiras e peles de animais, reações grandes e pausas cômicas; problemas modernos no mundo pré-histórico. Sátira do trabalho, natureza humana, hipóteses, humor ácido, fábulas, histórias infantis em inglês.
- **A4 Histórias acolhedoras** — cotidiano colorido (estações, quartos, cafés), luz suave, gestos discretos, close na hesitação e plano aberto para respirar. Relações, emoções, hábitos, crescimento, ansiedade e cansaço.
- **A5 Cartoon histórico** — cabeças brancas, contornos marcantes, cenários de época coloridos; roupas e arquitetura situam a história (samurai de Edo, Egito antigo). História mundial, civilizações, cotidiano antigo, figuras históricas, curiosidades bem-humoradas. Contribuição de estilo e prompts: [Lawal Ridwan / @leksautomate](https://github.com/leksautomate).
- **A6 Amber Noir** — inspirado em [@IfverseTales](https://www.youtube.com/@IfverseTales) (60 mil inscritos em 3 semanas). Moletom laranja, reflexos âmbar, sombras de ameixa, cidades em camadas, câmera contida, sem apresentador falando. Hipóteses, fábulas modernas, psicologia, descobertas, viradas.
- **A7 Rubber Hose Animation** — rosto branco circular, duas mechas curvas, corpo de linhas finas em cenários retrô desenhados; verde-sálvia, marfim, detalhes em vermelho desbotado; gestos elásticos, expressões marcantes, interação com objetos. Comédia absurda, fábulas do cotidiano, viradas, curtas guiados pela música.
- **A8 Inspirado no Ghibli** — cenários pintados em guache, azul intenso de céu e mar, nuvens altas, muros de pedra aquecidos pelo sol, blocos de cor e sombras definidas; bonecos de cores chapadas, cabeça redonda, olhos de pontinhos, membros finos. Viagens, pequenas aventuras do cotidiano, profissões, fábulas com fantasia.
- **A9 Sandbox Voxel** — cabeça cúbica branca, dois olhos quadrados, membros pretos e finos em mundo de blocos (bosque de cogumelos luminosos a telhados ensolarados); cada mecanismo acionado mostra o resultado na tela. Aventuras curtas, quebra-cabeças de construção, resgates, histórias de jogo com objetivo claro.
- **A10 Stop Motion de Papel** — teatro em miniatura de camadas de papel recortado; cabeça de papel marfim, membros finos cinza-carvão, fibras, bordas recortadas e sombras entre camadas à vista; ritmo de stop motion manual, objetos mudam de forma. Fábulas do cotidiano, curtas sem diálogo, comédias e viradas da interação com um objeto.

<a id="b-styles"></a>

### B · Estilos Code Engine

- **B1 Traço minimalista** — papel quase branco, traços vivos, títulos com propósito, rostos expressivos, poucos objetos coloridos, microanimações. Explicações no YouTube, educação, psicologia, crescimento pessoal, trabalho, produtos.
- **B2 Desenho à mão colorido** — inspirado em [@PsychToonsHQ](https://www.youtube.com/@PsychToonsHQ) (200 mil inscritos). Linhas finas, cenários cotidianos, cores suaves, legendas em papel marfim, closes e metáforas delicadas. Psicologia cotidiana, sono, hábitos, atenção, crescimento.
- **B3 Estilo TV retrô** — inspirado em [@BradikininVideos](https://www.youtube.com/@BradikininVideos) (55 mil inscritos em 3 semanas). Personagens brancos e cinza arredondados, brilho discreto, textura analógica e linhas de varredura, figuras luminosas no escuro, letras brancas limpas. Ciência cotidiana, psicologia, comportamento animal, curiosidades, pequenos mistérios.
- **B4 Suspense de sobrevivência** — inspirado em [@BeanieSurvives](https://www.youtube.com/@BeanieSurvives) (100 mil inscritos em 3 semanas). Cabeças redondas brancas, luvas brancas, aberturas em meia-sombra, closes perturbadores, ameaças saindo do escuro. Som: narração Brian, ambiência baixa e contínua, efeitos ligados à história. Regras de sobrevivência, lendas urbanas, fugas de desastres, suspense com virada.
- **B5 Explicação com personagem** — apresentador marcante no canto (personagem conhecido exige autorização) enquanto bonecos encenam a ideia; papel em tons quentes, palavras em preto e vermelho, peso exagerado, rebotes e objetos que se transformam. Som: narração conduz, boca/expressões/legendas acompanham a voz, efeitos marcam as ações, música leve não compete. Explicações, psicologia do dia a dia, observações, cultura pop, comentários bem-humorados.
- **B6 Meme Story Animation** — inspirado em [@RicksClips3000](https://www.youtube.com/@RicksClips3000) (cerca de 180 mil inscritos). Expressões de meme, traços de espessura variável, pintura fosca, cores e luz suaves; melhor resultado no vertical. Travellings laterais, profundidade em camadas, entrega de objetos, closes de reação, pausas para a gag. Curiosidades históricas, golpes, comédia absurda, histórias curtas com virada.
- **B7 Teatro pixel** — pixel art nítida, personagens brancos expressivos, paletas próprias por cena, sem desfoque nem imitação vetorial suavizada; reflexão final, teclas retrô, texto pulsando suavemente, trilha certa. Histórias de escolhas, lições irônicas, humor ácido, fábulas emocionantes com clima de videogame.
- **B8 Mitologia Grega** — inspirado em [@HeyHistorically](https://www.youtube.com/@HeyHistorically) (cerca de 1,65 milhão de inscritos). Rostos brancos expressivos, deuses com visuais distintos, iluminação em cel shading, templos/pátios/palácios em camadas com profundidade e câmera a serviço da narrativa. Mitos gregos, lendas, poder, destino, escolhas difíceis.
- **B9 Whiteboard Animation** — inspirado em [@abettermind](https://www.youtube.com/@abettermind) (cerca de 40 mil inscritos). Personagens, objetos, setas e anotações traço a traço num diagrama que cresce, com seleções, correções de texto e arrastes legíveis; fundo branco, linhas pretas finas, poucas cores de destaque, legendas manuscritas cinza de uma linha. Explicações educativas, psicologia e hábitos, processos, comparações, conceitos com demonstração visual. Música da amostra: [Tiptoes — Myuu (Nicolas Gasparini)](https://www.youtube.com/watch?v=lJKeIzPzrWE).
- **B10 Cotidiano** — personagens arredondados, brancos e sem rosto em cenários 2D com profundidade; noite escura em branco frio com halo ciano ou espaços acolhedores em branco suave e luz quente; sem narração por padrão; melhor no vertical. Gestos de segurar/soltar/reagir deixam causa e efeito claros; legendas curtas divididas pelo sentido, efeitos sincronizados, música e ambiente. Hábitos cotidianos, atenção, procrastinação, escolhas pessoais e consequências.
- **B11** — novos estilos Code Engine e animações por código em preparação upstream.

<a id="thumbnail-publishing-kit"></a>

## 🖼️ Kit de thumbnails de alto CTR e publicação

Pacote de finalização para os dois modos, alinhado a personagem, estilo, paleta e conflito aprovados, com metadados do YouTube prontos. Após o vídeo final, o assistente o oferece; opcional, pular não atrasa a entrega. Ou peça direto:

```text
Gere o kit de thumbnail e publicação para este vídeo:
- 1 imagem de thumbnail horizontal 16:9 que combine com o estilo aprovado
- 5 opções de títulos para YouTube
- Uma descrição, tags relevantes e marcações de tempo verificadas, quando disponíveis
- 1 pergunta de engajamento para o comentário fixado
- Um checklist pré-publicação com as verificações pendentes identificadas
```

O que o kit entrega:

- **Imagem de thumbnail**: capa horizontal 16:9 gerada quando há ferramenta de imagem adequada e os custos são autorizados. Contradições visuais marcantes, silhuetas limpas, tipografia legível no celular. Exemplos: “NO CAMERA?”, “THE FIRST JOB”, “SAMURAI VS TAXES”, “YOU vs YOU”, “BUSY ≠ BETTER”, “3AM. AGAIN.” (`../../assets/readme/thumbnails/`; imagens na galeria).
- **5 opções de título de alto CTR**: intenção de busca, lacunas de curiosidade e apelo amplo.
- **Descrição para YouTube Studio e SEO**: resumo do tema, tags relevantes e marcações de tempo do corte final ou de uma linha do tempo verificada.
- **Gancho para comentário fixado**: pergunta pertinente que convida a conversa genuína.
- **Checklist pré-publicação**: áreas seguras no celular, contraste, precisão do conteúdo e situação dos direitos dos materiais. Sem garantia de liberação no Content-ID ou de elegibilidade para monetização.

Sem ferramenta de imagem disponível, o assistente explica a limitação e entrega o pacote de texto. Pedido antecipado a partir do roteiro aprovado gera rascunhos, com as verificações do corte final pendentes. Baixe a capa e copie o texto para o YouTube Studio ou TikTok; nada é enviado ou publicado automaticamente.

<a id="faq"></a>

## ❓ Perguntas frequentes

**É mesmo gratuito?** O Skill sim: código aberto MIT, uso pessoal e comercial, sem assinatura (contra SaaS de US$ 30–60/mês), sem taxas escondidas. Custam os serviços conectados: plano do agente de IA (Codex, Claude Code), APIs de imagem ou voz (Google Gemini, ElevenLabs) e, no modo A, créditos de geração de vídeo (Google Flow).

**Quais ferramentas são recomendadas?** As dos modos acima — Google Flow para gerar clipes no A, Codex para produzir o vídeo completo no B; o modelo de geração de imagens é escolha sua. Comece com uma amostra curta com áudio para conferir estilo visual, legendas e som antes do vídeo completo.

**Posso fazer sem roteiro pronto?** Sim: cole uma ideia inicial, um pensamento espontâneo, um link de notícia ou um post inteiro. O diretor extrai o conflito central, escreve um gancho de 3 segundos e organiza história e planos conforme tema, duração e estilo, com timing cômico e indicações de narração.

**Como mantém a retenção?** Gancho de 3 segundos (contradição visual imediata ou lacuna de curiosidade), metáforas visuais para conceitos abstratos (ansiedade como roda de hamster encolhendo, esgotamento como bateria em 1%) e ritmo com pausas estruturadas, planos de reação e indicações de efeitos sonoros, acompanhando o timing de criadores como Casually Explained.

**Posso monetizar no YouTube e no TikTok?** Sim, os vídeos são seus; cada um tem roteiro, ritmo e encenação próprios, sem material reutilizado — o ponto da política de “Reused Content” do YouTube. YouTube Partner Program e TikTok Creator Rewards decidem pelo canal como um todo: acrescente suas ideias e voz, publique com constância e siga as regras de IA de cada plataforma.

**Preciso saber programar ou ter GPU cara?** Não. O modo A pode usar plataformas de vídeo online; no B, o agente escreve o código e renderiza localmente. O desempenho do computador afeta a velocidade de produção, não a viabilidade.

## Segurança, recursos e licença

- Execução local com Python, Node.js e `ffmpeg`, zero telemetria segundo o upstream. Chaves de API só de variáveis de ambiente, para `generativelanguage.googleapis.com`, `api.apimart.ai` ou `deeptimetoken.com` apenas quando configuradas. Resumo legível por IA: [visão geral oficial na Web](https://doorlessai.github.io/stickman-video-director/) e `../../llms.txt`.
- A biblioteca de áudio B (`../../references/b-audio-library.md`) tem 774 efeitos e transições, 31 músicas e 85 jingles curtos, licenciados e prontos para usar.
- [Licença MIT](https://github.com/doorlessai/stickman-video-director/blob/main/LICENSE): usar, modificar, distribuir e utilizar comercialmente sem pagar pelo Skill; ao distribuir o projeto ou partes substanciais, mantenha os avisos de direitos autorais e de licença. Músicas, efeitos sonoros e outros recursos de terceiros continuam sujeitos às próprias licenças e exigências de atribuição; consulte os avisos dos respectivos recursos. Fornecido “como está”, sem garantias.

## Detail Files

- `../../README.pt-BR-style-gallery.md` — galeria upstream em português: descrições completas, títulos/legendas de exemplo, GIFs de prévia e links de amostras de A1–A10 e B1–B10, mais imagens de exemplo de thumbnails. Abra com `muse.read` ao escolher estilo pelas amostras ou precisar de link de amostra/prévia.
- `../../README.pt-BR-upstream-extras.md` — patrocinadores/parceiros de API upstream, roadmap de stars, estilos planejados, comunidade, projeto irmão (Explainer Video) e tabela comparativa. Preços/ofertas ali são afirmações upstream, não verificados como atuais; abra com `muse.read` só se o usuário perguntar por isso.
