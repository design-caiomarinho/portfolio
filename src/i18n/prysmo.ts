import type { Lang } from "./index";

/*
 * Textos do case Prysmo. Este é o único lugar para corrigir o texto:
 * cada chave traz o inglês (en) e o português (pt) lado a lado.
 * A página (src/pages/[...lang]/projects/prysmo.astro) só lê daqui.
 */
const copy = {
  // 1. Cabeçalho do case
  "case.back": {
    en: "Back",
    pt: "Voltar",
  },
  "case.title": {
    en: "Redesigning how speeches move between legislative intelligence teams",
    pt: "Redesenhando como os discursos circulam entre equipes de inteligência legislativa",
  },
  "case.support": {
    en: "Behind everything Prysmo delivers, teams follow political activity day after day. My challenge was to improve how their work flows.",
    pt: "Por trás de tudo o que o Prysmo entrega, equipes acompanham a atividade política todos os dias. Meu desafio foi melhorar como o trabalho delas flui.",
  },
  // Rótulo igual ao do case Praieros (não vem no arquivo de textos)
  "case.meta-type-label": {
    en: "Type",
    pt: "Tipo",
  },
  // Navbar do case e card da home
  "case.meta": {
    en: "Web App, 2026",
    pt: "Web App, 2026",
  },
  "case.meta-type": {
    en: "Web App",
    pt: "Web App",
  },
  "case.meta-type-2": {
    en: "B2B",
    pt: "B2B",
  },
  "case.meta-type-3": {
    en: "Internal System",
    pt: "Sistema interno",
  },
  "case.meta-role": {
    en: "Role: Product Designer, UX Researcher",
    pt: "Função: Product Designer, UX Researcher",
  },
  "case.meta-timeline": {
    en: "Timeline: Ongoing",
    pt: "Período: Em andamento",
  },
  "case.note-text": {
    en: "A quick heads-up: this case is about a 10-minute read. I would really like to show you how I made each decision, not just how the screens look. Thanks for taking the time.",
    pt: "Um aviso rápido: este case leva cerca de 10 minutos de leitura. Gostaria muito de mostrar como tomei cada decisão, e não só como as telas ficaram. Obrigado por dedicar esse tempo.",
  },
  "case.note-images": {
    en: "Names and data in the images are fictional.",
    pt: "Os nomes e dados nas imagens são fictícios.",
  },
  "case.note-shortcuts-label": {
    en: "Short on time?",
    pt: "Pouco tempo?",
  },
  "case.shortcut-highlights": {
    en: "UI highlights",
    pt: "Destaques de UI",
  },
  "case.shortcut-solution": {
    en: "Solution",
    pt: "Solução",
  },
  "case.shortcut-outcome": {
    en: "Outcome",
    pt: "Resultado",
  },

  "case.hero-alt": {
    en: "Session reading screen in three columns: list of speakers, speeches with highlighted passages, and a panel of marks with teams, status and actions.",
    pt: "Tela de leitura de uma sessão em três colunas: lista de oradores, discursos com trechos destacados e painel de marcações com equipes, estado e ações.",
  },

  // 2. Introduction
  "intro.title": {
    en: "Introduction",
    pt: "Introdução",
  },
  "intro.lead1": {
    en: "Who reads a speech in Congress before the client hears about it, and how does the next team know what comes after?",
    pt: "Quem lê um discurso no Congresso antes de o cliente saber dele, e como a equipe seguinte sabe o que vem depois?",
  },
  "intro.text1": {
    en: "Prysmo is a legislative intelligence platform. The flow in this case is only one part of it: the routine of the internal team that prepares each speech before it reaches the client. First, the Content team reads the official transcripts and marks the relevant passages. Then the Issues Analyst classifies each passage by topic, and Client Service registers clients, stance and impact until the speech reaches the Prysmo app. The screens were born inside the development team: they worked, but never went through design. For the people using them every day, what UX solves was missing, such as hierarchy, states and language, and it showed.",
    pt: "O Prysmo é uma plataforma de inteligência legislativa. O fluxo deste case é só uma parte dela: a rotina da equipe interna que prepara cada discurso antes de ele chegar ao cliente. Primeiro, a equipe de Conteúdo lê as transcrições oficiais e marca os trechos relevantes. Depois, o Analista de Issues classifica cada trecho por tema, e o Atendimento cadastra clientes, posicionamento e impacto até o discurso chegar ao app Prysmo. As telas nasceram dentro do time de desenvolvimento: funcionavam, mas nunca passaram por design. Para quem as usava todo dia, faltava o que o UX resolve, como hierarquia, estados e linguagem, e isso se sentia.",
  },
  "intro.text2": {
    en: "This project redesigns how speeches move between those teams. This case shows the first stage: a UX Review of the whole flow and the refinements to the Content screens, the first to be ready. The project is still ongoing.",
    pt: "Este projeto redesenha como os discursos circulam entre essas equipes. Este case mostra a primeira etapa: um UX Review do fluxo inteiro e os refinamentos das telas de Conteúdo, as primeiras a ficarem prontas. O projeto segue em andamento.",
  },
  "intro.quote-label": {
    en: "Where it all starts",
    pt: "Onde tudo começa",
  },
  "intro.quote": {
    en: "Before the client knows, a team reads and decides which passages matter.",
    pt: "Antes de o cliente saber, uma equipe lê e decide quais trechos importam.",
  },

  // 3. Context
  "context.title": {
    en: "Context",
    pt: "Contexto",
  },
  "context.text1": {
    en: "Prospectiva uses Prysmo to follow speeches in the Brazilian Congress. Each team works in its own application and with a different unit of work: the transcript, in Content, the case, in Issues Analyst, and the passage, in Client Service. At each handoff the speech changes screen and unit, and that is where it is most at risk of getting lost.",
    pt: "A Prospectiva usa o Prysmo para acompanhar discursos no Congresso Brasileiro. Cada equipe trabalha em uma aplicação própria e com uma unidade de trabalho diferente: a nota, em Conteúdo, o caso, no Analista de Issues, e o trecho, no Atendimento. A cada passagem o discurso muda de tela e de unidade, e é aí que ele corre mais risco de se perder.",
  },
  "context.text2": {
    en: "The business goal was clear from the start: take each speech from the official transcript to Prysmo, classified and with no bottlenecks between teams.",
    pt: "O objetivo de negócio ficou claro desde o início: levar cada discurso da nota taquigráfica até o Prysmo, classificado e sem gargalos entre as equipes.",
  },
  "context.compare-before-alt": {
    en: "Before: list of official transcripts with three counters at the top, collapsed filters and a \"View transcript\" button on each session.",
    pt: "Antes: lista de notas taquigráficas com três contadores no topo, filtros recolhidos e um botão “Ver nota taquigráfica” em cada sessão.",
  },
  "context.compare-after-alt": {
    en: "After: the list opens on pending transcripts, with status tabs, search and visible filters. Each session shows its status and a \"Mark passages\" button.",
    pt: "Depois: a lista abre nas notas pendentes, com abas por estado, busca e filtros visíveis. Cada sessão mostra seu estado e o botão “Marcar trechos”.",
  },
  "context.compare-value": {
    en: "{value}% of the previous screen visible",
    pt: "{value}% da tela anterior visível",
  },
  "context.compare-control": {
    en: "Drag to compare before and after",
    pt: "Arraste para comparar o antes e o depois",
  },
  "context.caption1": {
    en: "The Content team's note screen side by side: before the redesign and after it. Client names and critical data have been hidden.",
    pt: "A tela de nota da equipe de Conteúdo lado a lado: antes do redesenho e depois dele. Nomes de clientes e dados críticos foram ocultados.",
  },

  // 4. Problem
  "problem.title": {
    en: "Problem",
    pt: "Problema",
  },
  "problem.lead1": {
    en: "What keeps the speech from flowing?",
    pt: "O que impede o discurso de fluir?",
  },
  "problem.text1": {
    en: "In the flow audit I led, I went through the 33 screens of the three teams and recorded 162 usability, interface and copy clarity issues. Four themes show how they play out in the teams' routine.",
    pt: "Na auditoria do fluxo que conduzi, percorri as 33 telas das três equipes e registrei 162 problemas de usabilidade, interface e clareza dos textos. Quatro temas mostram como eles se manifestam na rotina das equipes.",
  },
  "problem.card1.label": {
    en: "Consistency",
    pt: "Consistência",
  },
  "problem.card1.title": {
    en: "One concept, many names",
    pt: "Um conceito, vários nomes",
  },
  "problem.card1.text": {
    en: "The same concept gets different names across screens and teams, and whoever follows the passage has to translate.",
    pt: "O mesmo conceito recebe nomes diferentes entre telas e equipes, e quem acompanha o trecho precisa traduzir.",
  },
  "problem.card2.label": {
    en: "Concentration",
    pt: "Concentração",
  },
  "problem.card2.title": {
    en: "A pattern, not a screen",
    pt: "Um padrão, não uma tela",
  },
  "problem.card2.text": {
    en: "The issues form 14 themes, and ten of them show up in all three teams, not on a single screen.",
    pt: "Os problemas formam 14 temas, e dez deles aparecem nas três equipes, não em uma tela só.",
  },
  "problem.card3.label": {
    en: "Traceability",
    pt: "Rastreabilidade",
  },
  "problem.card3.title": {
    en: "Where is the passage?",
    pt: "Onde está o trecho?",
  },
  "problem.card3.text": {
    en: "Whoever receives the passage does not know for sure where it is or what has already been done with it.",
    pt: "Quem recebe o trecho não sabe ao certo onde ele está nem o que já foi feito com ele.",
  },
  "problem.card4.label": {
    en: "Cross-team impact",
    pt: "Impacto entre equipes",
  },
  "problem.card4.title": {
    en: "Effect without warning",
    pt: "Efeito sem aviso",
  },
  "problem.card4.text": {
    en: "What one team does changes the next team's work, and the effect is not clear at the moment it happens.",
    pt: "O que uma equipe faz altera o trabalho da seguinte, e o efeito não fica claro na hora em que acontece.",
  },
  "problem.text4": {
    en: "These four are slices: the diagnosis has other themes, and almost all of them trace back to two structural causes that reinforce each other. The first is about process. The flow runs without rules for what falls outside the happy path (returning a passage, who is responsible for it, what gets recorded, the vocabulary of states), and each screen improvises its own answer. The second is about the interface. Without hierarchy, all information weighs the same, the main action does not stand out and colors and badges have no legend. One makes the other worse: with no rule defined, the screen has nothing to prioritize.",
    pt: "Esses quatro são recortes: o diagnóstico tem outros temas, e quase todos remontam a duas causas estruturais que se reforçam. A primeira é de processo. O fluxo opera sem regras para o que foge do caminho feliz (devolução de um trecho, responsabilidade por ele, o que fica registrado, vocabulário dos estados), e cada tela improvisa a própria resposta. A segunda é de interface. Sem hierarquia, a informação pesa igual, a ação principal não se destaca e cores e selos não têm legenda. Uma agrava a outra: sem regra definida, a tela não tem o que priorizar.",
  },
  "problem.image-slot1": {
    en: "End-to-end flow with return paths",
    pt: "Fluxo ponta a ponta com os caminhos de volta",
  },
  "problem.caption1": {
    en: "Returns and edits cross teams: paths validated on screen, others assumed from analysis.",
    pt: "Retornos e edições cruzam equipes: caminhos validados na tela, outros assumidos a partir da análise.",
  },
  "problem.alt1": {
    en: "End-to-end flowchart in lanes: Content, Analyst, Review (next sprint) and Client Service. Revoking, editing, a review rejection and an adjustment request send work from one lane to another, while reopening stays in Client Service. Colors set apart what was seen on screen, assumptions to validate, passage states and decisions.",
    pt: "Fluxograma ponta a ponta em raias: Conteúdo, Analista, Revisão (próxima sprint) e Atendimento. Revogação, edição, rejeição na revisão e pedido de ajuste levam o trabalho de uma raia para outra, e a reabertura fica no Atendimento. As cores separam o que foi visto nas telas, as hipóteses a validar, os estados do trecho e as decisões.",
  },
  "problem.text2": {
    en: "The problem, in one sentence",
    pt: "O problema, em uma frase",
  },
  "problem.text3": {
    en: "Each screen serves the team that uses it well. What the flow does not yet account for is the handoff between them, and it is in that transition, when the passage changes hands, screen and unit of work, that the speech loses its way.",
    // Espaço inseparável depois das palavras de uma letra, para nenhuma ficar sozinha no fim da linha
    pt: "Cada tela atende bem a equipe que a usa. O que o fluxo ainda não contempla é a passagem entre elas, e é nessa transição, em que o trecho muda de mãos, de tela e de unidade de trabalho, que o discurso perde o rumo.",
  },

  // 5. Solution
  "solution.title": {
    en: "Solution",
    pt: "Solução",
  },
  "solution.lead1": {
    en: "The audit guided three approach decisions",
    pt: "A auditoria orientou três decisões de abordagem",
  },
  "solution.d1.label": {
    en: "Decision 1",
    pt: "Decisão 1",
  },
  "solution.d1.title": {
    en: "Map the whole flow before fixing one team",
    pt: "Mapear o fluxo inteiro antes de corrigir uma equipe",
  },
  "solution.d1.text": {
    en: "Optimizing one team in isolation shifts the problem to the next. The end-to-end map put the main path side by side with five return paths (a rejection in review, an adjustment request, an edit, a reopening and a revocation), and showed that these returns still had no defined destination.",
    pt: "Otimizar uma equipe isoladamente desloca o problema para a seguinte. O desenho de ponta a ponta colocou lado a lado o caminho principal e cinco caminhos de volta (rejeição na revisão, pedido de ajuste, edição, reabertura e revogação), e mostrou que esses retornos ainda não tinham destino definido.",
  },
  "solution.d2.label": {
    en: "Decision 2",
    pt: "Decisão 2",
  },
  "solution.d2.title": {
    en: "Make the impact on the other teams visible",
    pt: "Tornar visível o impacto nas outras equipes",
  },
  "solution.d2.text": {
    en: "To move forward without stalling while waiting for decisions, I framed the rules for editing, returning and revoking as numbered assumptions, each with the expected effect if it changes. That way the design keeps moving and the team validates specific points.",
    pt: "Para avançar sem travar à espera de decisões, formulei as regras de edição, devolução e revogação como premissas numeradas, cada uma com o efeito previsto caso ela mude. Assim o desenho segue em frente e o time valida pontos objetivos.",
  },
  "solution.d3.label": {
    en: "Decision 3",
    pt: "Decisão 3",
  },
  "solution.d3.title": {
    en: "Separate what depends on a decision from what is only interface",
    pt: "Separar o que depende de decisão do que é só interface",
  },
  "solution.d3.text": {
    en: "Of the 162 findings, 55 depend on a flow rule, 47 are purely interface, 57 combine both and 3 are bugs. With that reading, the interface moves ahead without waiting for decisions, and whatever depends on them reaches the team as a specific question.",
    pt: "Dos 162 achados, 55 dependem de regra de fluxo, 47 são puramente de interface, 57 combinam os dois e 3 são defeitos. Com essa leitura, a interface avança sem esperar decisões, e o que depende delas chega ao time como pergunta objetiva.",
  },

  // 6. UI Highlights
  "highlights.title": {
    en: "UI Highlights",
    pt: "Destaques de UI",
  },
  "highlights.intro1": {
    en: "From the session list to marking and the history of each passage",
    pt: "Da lista de sessões à marcação e ao histórico de cada trecho",
  },
  "highlights.intro2": {
    en: "Each screen responds to findings from the audit and follows the order of the work, from reading the transcript to marking the passages and the history of each one.",
    pt: "Cada tela responde a achados da auditoria e segue a ordem do trabalho, da leitura da nota à marcação dos trechos e ao histórico de cada um.",
  },
  "highlights.list.caption": {
    en: "The list opens on pending notes, with counters and filters above.",
    pt: "A lista abre nas notas pendentes, com contadores e filtros acima.",
  },
  "highlights.list.alt": {
    en: "Transcript list with status tabs (4 pending, 2 in progress, 7 completed, 13 total), search, and period, house, body and speaker filters. Each session card shows date, number of speeches and speakers, status, and the \"Original text\" and \"Mark passages\" buttons.",
    pt: "Lista de notas taquigráficas com abas por estado (4 pendentes, 2 em andamento, 7 concluídas, 13 no total), busca e filtros de período, casa, órgão e orador. Cada cartão mostra data, número de discursos e oradores, estado e os botões “Texto original” e “Marcar trechos”.",
  },
  "highlights.open-note.caption": {
    en: "The note opens with the speaker list beside the text.",
    pt: "A nota abre com a lista de oradores ao lado do texto.",
  },
  "highlights.open-note.alt": {
    en: "Close-up of an open session: on the left, a searchable list of speakers with the current one highlighted; on the right, the session details and the speech text, with a cited client underlined.",
    pt: "Detalhe de uma sessão aberta: à esquerda, a lista de oradores com busca e o orador atual destacado; à direita, os dados da sessão e o texto do discurso, com um cliente citado sublinhado.",
  },
  "highlights.select.caption": {
    en: "When text is selected, the mark button appears next to the passage.",
    pt: "Ao selecionar o texto, o botão de marcar aparece junto ao trecho.",
  },
  "highlights.select.alt": {
    en: "A sentence selected in blue inside a speech, with a floating \"Mark passage\" button just below the selection.",
    pt: "Uma frase selecionada em azul dentro de um discurso, com o botão flutuante “Marcar trecho” logo abaixo da seleção.",
  },
  "highlights.mark.caption": {
    en: "Marking requires at least one team, and the last choice comes preselected.",
    pt: "A marcação exige ao menos uma equipe, e a última escolha já vem selecionada.",
  },
  "highlights.mark.alt": {
    en: "\"Mark passage\" window with the speaker, the selected passage with an option to adjust it, buttons to choose the receiving teams (Energy and Industry selected), an optional comment and the \"Cancel\" and \"Validate mark\" buttons.",
    pt: "Janela “Marcar trecho” com o orador, o trecho selecionado com opção de ajuste, botões para escolher as equipes que recebem (Energia e Indústria marcadas), comentário opcional e os botões “Cancelar” e “Validar marcação”.",
  },
  "highlights.marked.caption": {
    en: "Each mark shows one state, its teams and one main action.",
    pt: "Cada marcação mostra um estado, suas equipes e uma ação principal.",
  },
  "highlights.marked.alt": {
    en: "Session screen in three columns: speakers, speeches with marked passages underlined, and a panel of marks with team and status filters. The open card shows status, passage, teams, author and the actions add team, edit, revoke and view trail.",
    pt: "Tela da sessão em três colunas: oradores, discursos com os trechos marcados sublinhados e um painel de marcações com filtros por equipe e estado. O cartão aberto mostra estado, trecho, equipes, autoria e as ações de adicionar equipe, editar, revogar e ver a trilha.",
  },
  "highlights.trail.caption": {
    en: "The trail shows where a passage is and who did what.",
    pt: "A trilha mostra onde o trecho está e quem fez o quê.",
  },
  "highlights.trail.alt": {
    en: "Mark trail panel open over the session: a notice that the passage is with Client Service, the steps from Content to Prysmo, and a dated history of who marked and edited it, with the teams before and after the change.",
    pt: "Painel da trilha da marcação aberto sobre a sessão: um aviso de que o trecho está com o Atendimento, as etapas de Conteúdo a Prysmo e o histórico com data de quem marcou e editou, com as equipes antes e depois da mudança.",
  },

  // 7. Process
  "process.title": {
    en: "Process",
    pt: "Processo",
  },
  "process.lead1": {
    en: "The method followed a sequence in which each step answered a question and left traceable evidence",
    pt: "O método seguiu uma sequência em que cada etapa respondia a uma pergunta e deixava uma evidência rastreável",
  },
  // Rótulos das etapas, no mesmo formato do case Praieros
  "process.step1.label": {
    en: "01 / Planning",
    pt: "01 / Planejamento",
  },
  "process.step2.label": {
    en: "02 / Walkthrough",
    pt: "02 / Percurso",
  },
  "process.step3.label": {
    en: "03 / Mapping",
    pt: "03 / Mapeamento",
  },
  "process.step4.label": {
    en: "04 / Analysis",
    pt: "04 / Análise",
  },
  "process.step5.label": {
    en: "05 / Logging",
    pt: "05 / Registro",
  },
  "process.step6.label": {
    en: "06 / Grouping",
    pt: "06 / Agrupamento",
  },
  "process.step7.label": {
    en: "07 / Prioritization",
    pt: "07 / Priorização",
  },
  "process.step8.label": {
    en: "08 / Validation",
    pt: "08 / Validação",
  },
  "process.item1": {
    en: "Plan the audit",
    pt: "Planejar a auditoria",
  },
  "process.item2": {
    en: "Business goal, scope and a task-based approach, following the speech from the transcript to Prysmo. Page-by-page analysis came in as a complement, because the problem lies in the handoff between teams, which no single screen shows.",
    pt: "Objetivo de negócio, escopo e uma abordagem por tarefa, seguindo o discurso da nota ao Prysmo. A análise por página entrou como complemento, porque o problema está na passagem entre equipes, que nenhuma tela mostra sozinha.",
  },
  "process.item3": {
    en: "Walk the flow without disrupting real work",
    pt: "Percorrer o fluxo sem interromper o trabalho real",
  },
  "process.item4": {
    en: "Test environment, in read-only mode, across the four roles. No action that changes data was performed, and whatever depended on one was left as \"to be confirmed\".",
    pt: "Ambiente de teste, em modo só leitura, nos quatro papéis. Nenhuma ação que altera dados foi executada, e o que dependia delas ficou como “a confirmar”.",
  },
  "process.item5": {
    en: "Map roles, states and actions",
    pt: "Mapear papéis, estados e ações",
  },
  "process.item6": {
    en: "What each team receives, does and passes back, with a proposal for a single name for each state.",
    pt: "O que cada equipe recebe, faz e devolve, com uma proposta de nomenclatura única para cada estado.",
  },
  "process.item7": {
    en: "Analyze each role",
    pt: "Analisar cada papel",
  },
  "process.item8": {
    en: "33 screens (11 in Content, 14 in Issues Analyst, 8 in Client Service), through three lenses (usability, interface and copy clarity) and a four-question cognitive walkthrough: will the person want the right action, notice that it exists, connect the name to the effect and see that they are making progress?",
    pt: "33 telas (11 de Conteúdo, 14 do Analista, 8 do Atendimento), com três lentes (usabilidade, interface e clareza dos textos) e um percurso cognitivo de quatro perguntas: a pessoa vai querer a ação certa, perceber que ela existe, ligar o nome ao efeito e ver que está avançando?",
  },
  "process.item9": {
    en: "Log each finding on a card",
    pt: "Registrar cada achado em um cartão",
  },
  "process.item10": {
    en: "Each finding got a unique code, severity (critical, high, medium or low), effort, evidence, impact and a recommendation. Result: 69 findings in Content, 62 in Issues Analyst and 31 in Client Service.",
    pt: "Cada achado ganhou código único, criticidade (crítico, alto, médio ou baixo), esforço, evidência, impacto e recomendação. Resultado: 69 achados em Conteúdo, 62 no Analista e 31 no Atendimento.",
  },
  "process.item11": {
    en: "Group into 14 themes",
    pt: "Agrupar em 14 temas",
  },
  "process.item12": {
    en: "The 162 findings were gathered in an affinity map, with each one placed in a single theme. Grouping shifts the reading from the screen to the pattern: ten of the 14 themes cut across all three teams, which points to product and flow issues, not isolated screens.",
    pt: "Os 162 achados foram reunidos em um mapa de afinidade, com cada um alocado em um único tema. O agrupamento desloca a leitura da tela para o padrão: dez dos 14 temas atravessam as três equipes, o que indica questões de produto e de fluxo, não de telas isoladas.",
  },
  "process.item13": {
    en: "Prioritize",
    pt: "Priorizar",
  },
  "process.item14": {
    en: "Impact × effort to decide where to start, and a cut by lens to separate flow rules from interface polish.",
    pt: "Impacto × esforço para decidir por onde começar, e um recorte por lente para separar regra de fluxo de acabamento de interface.",
  },
  "process.item15": {
    en: "Validate assumptions and design the flow",
    pt: "Validar premissas e desenhar o fluxo",
  },
  "process.item16": {
    en: "Numbered hypotheses about the end-to-end flow and an annotated specification, in which each requirement points back to the finding that originated it.",
    pt: "Hipóteses numeradas sobre o fluxo de ponta a ponta e uma especificação anotada, em que cada requisito remete ao achado que o originou.",
  },

  // 8. Outcome
  "outcome.title": {
    en: "Outcome",
    pt: "Resultado",
  },
  "outcome.lead1": {
    en: "A diagnosis of the whole flow and the first refined screens, grounded in evidence",
    pt: "Um diagnóstico do fluxo inteiro e as primeiras telas refinadas, ancorados em evidência",
  },
  "outcome.text1": {
    en: "I delivered 16 desktop frames for Content and an annotated specification, with each requirement linked to the finding that originated it. The project is still in progress, with the Issues Analyst and Client Service being designed. Updated in December 2026.",
    pt: "Entreguei 16 frames desktop de Conteúdo e uma especificação anotada, com cada requisito ligado ao achado que o originou. O projeto segue em andamento, com Analista de Issues e Atendimento em desenho. Atualizado em dezembro de 2026.",
  },
  "outcome.text2": {
    en: "The problem",
    pt: "O problema",
  },
  "outcome.text3": {
    en: "What I built",
    pt: "O que construí",
  },
  "outcome.item1": {
    en: "The same concept had different names on each screen",
    pt: "O mesmo conceito tinha nomes diferentes em cada tela",
  },
  "outcome.item2": {
    en: "A single naming proposal for each state of the flow",
    pt: "Uma proposta de nomenclatura única para cada estado do fluxo",
  },
  "outcome.item3": {
    en: "The flow's return paths, such as returning, editing and revoking, had no defined destination",
    pt: "Os retornos do fluxo, como devolução, edição e revogação, não tinham destino definido",
  },
  "outcome.item4": {
    en: "Numbered premises, with the effect of each one if it changes, for the team to validate",
    pt: "Premissas numeradas, com o efeito de cada uma caso mude, para o time validar",
  },
  "outcome.item5": {
    en: "Flow decisions and interface polish were mixed together in the findings",
    pt: "Decisão de fluxo e acabamento de interface se misturavam nos achados",
  },
  "outcome.item6": {
    en: "A cut that separates what depends on rules from what the interface can solve now",
    pt: "Um recorte que separa o que depende de regra do que a interface resolve já",
  },
  "outcome.text4": {
    en: "Next steps",
    pt: "Próximos passos",
  },
  "outcome.item7": {
    en: "Design the Issues Analyst and Client Service flows on the same map and the same naming, covering success, error, loading, empty and warning states.",
    pt: "Desenhar os fluxos do Analista de Issues e do Atendimento sobre o mesmo mapa e a mesma nomenclatura, cobrindo estados de sucesso, erro, carregamento, vazio e aviso.",
  },
  "outcome.item8": {
    en: "Settle with the team the four decisions that shape the design, such as where a returned passage goes and who owns the client registry.",
    pt: "Fechar com o time as quatro decisões que condicionam o desenho, como o destino de um trecho devolvido e a responsabilidade pelo cadastro de clientes.",
  },
  "outcome.item9": {
    en: "Plan usability tests with the people who use the screens every day, to measure the effect of the changes, since there are no outcome metrics yet.",
    pt: "Planejar testes de usabilidade com quem usa as telas no dia a dia, para medir o efeito das mudanças, já que ainda não há métricas de resultado.",
  },
  "outcome.text5": {
    en: "What I take from this",
    pt: "O que levo disso",
  },
  "outcome.text6": {
    en: "In flows between teams, the design challenge lies in the handoff of work, not inside each screen.",
    pt: "Em fluxos entre equipes, o desafio de design está na passagem do trabalho, não dentro de cada tela.",
  },

  // 9. Menu lateral do case e rodapé
  "case.footer.rights": {
    en: "All rights reserved.",
    pt: "Todos os direitos reservados.",
  },
} satisfies Record<string, Record<Lang, string>>;

export type PrysmoKey = keyof typeof copy;

export const prysmo = (lang: Lang) => (key: PrysmoKey) => copy[key][lang];
