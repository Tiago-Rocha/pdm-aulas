/* Simulados das certificações Claude · PDM.
   Uma página de entrada (data-page="hub") com as quatro certificações, da mais fácil à mais difícil,
   e uma página por certificação (data-cert="associate|developer|architect|architect-pro").
   Cada certificação tem 4 conjuntos de 20 perguntas, do banco aberto de Amey Thakur (quiz-bank.js, MIT, em inglês).
   A Architect tem também as nossas 20 perguntas (Q, em PT e EN); a Developer tem os seis conjuntos de Anas Riad (quiz-sets.js).
   Ordem das perguntas baralhada, porquê a seguir a cada resposta, nota na escala da prova (100 a 1000, passa com 720).
   O progresso fica no localStorage. Nas nossas e nas de Anas Riad a certa é a primeira opção e as opções são baralhadas;
   nas do banco ficam pela ordem A a D do original, porque os porquês citam as letras. */
(function () {
  "use strict";
  var app = document.getElementById("app");
  var LANG = document.documentElement.getAttribute("data-lang") === "en" ? "en" : "pt";
  var KEY = "pdm-quiz-claude-" + LANG;
  var CERT = app.getAttribute("data-cert");
  var BANK = window.PDM_QUIZ_BANK || {};

  var T = {
    pt: {
      hubTitle: "Simulados das certificações Claude",
      hubIntro: "Quatro provas, da mais fácil à mais difícil. Começa pela Associate. Sem consulta e sem IA: só tu e o que sabes.",
      level: "Nível",
      f1: "perguntas", f2: "domínios", f3: "para passar", f4: "por pergunta",
      go: "Começar", resume: "Continuar", restart: "Recomeçar", setsT: "Conjuntos de 20",
      other: "English version", light: "Tema claro", dark: "Tema escuro", of: "de", next: "Seguinte", last: "Ver resultado",
      right: "Certo", wrong: "Errado", pass: "Passavas na prova", fail: "Ainda não passavas",
      scaleNote: "Escala da prova: 100 a 1000. Passa com 720.",
      byDom: "Por domínio", review: "As que falhaste", none: "Não falhaste nenhuma. Mostra ao professor.",
      yours: "Escolheste: ", answer: "Certa: ", again: "Fazer outra vez", hits: "certas",
      more: "Mais treino",
      moreTxt: "176 perguntas em seis conjuntos, de um simulado da Developer Foundations feito por Anas Riad. Não é material oficial da Anthropic.",
      src: "Original", set: "Conjunto", qs: "perguntas", home: "Início", pick2: "Escolhe duas", answers: "Certas: ",
      pdm: "Simulado da aula", pdmSub: "em português",
      all: "Todas as certificações", best: "melhor", doneOf: "feitas",
      enNote: "As perguntas dos conjuntos estão em inglês, como na prova a sério.",
      credit: "Vêm do banco aberto de Amey Thakur (licença MIT).",
      creditHub: "Perguntas de treino do banco aberto de Amey Thakur (licença MIT) e de Anas Riad. Não é material oficial da Anthropic.",
      certs: {
        associate: ["Associate", "Foundations", "Usar o Claude no trabalho: pedir bem, verificar o que ele responde e saber quando não confiar."],
        developer: ["Developer", "Foundations", "Fazer apps com o Claude: API, ferramentas, e quando vale a pena um agente."],
        architect: ["Architect", "Foundations", "Desenhar sistemas de agentes: subagentes, Claude Code, MCP e contexto."],
        "architect-pro": ["Architect", "Professional", "O nível acima: integração, avaliação, governação e falar com o cliente."]
      }
    },
    en: {
      hubTitle: "Claude certification practice tests",
      hubIntro: "Four exams, from easiest to hardest. Start with Associate. Closed book, no AI: just you and what you know.",
      level: "Level",
      f1: "questions", f2: "domains", f3: "to pass", f4: "per question",
      go: "Start", resume: "Continue", restart: "Start over", setsT: "Sets of 20",
      other: "Versão em português", light: "Light theme", dark: "Dark theme", of: "of", next: "Next", last: "See result",
      right: "Correct", wrong: "Wrong", pass: "You would pass the exam", fail: "Not a pass yet",
      scaleNote: "Exam scale: 100 to 1000. Pass mark is 720.",
      byDom: "By domain", review: "The ones you missed", none: "You missed none. Show the teacher.",
      yours: "You chose: ", answer: "Correct: ", again: "Take it again", hits: "correct",
      more: "More practice",
      moreTxt: "176 questions in six sets, from a Developer Foundations practice test made by Anas Riad. Not official Anthropic material.",
      src: "Original", set: "Set", qs: "questions", home: "Home", pick2: "Pick two", answers: "Correct: ",
      pdm: "Class practice test", pdmSub: "written for this course",
      all: "All certifications", best: "best", doneOf: "done",
      enNote: "",
      credit: "Set questions: open bank by Amey Thakur (MIT licence).",
      creditHub: "Practice questions from the open bank by Amey Thakur (MIT licence) and from Anas Riad. Not official Anthropic material.",
      certs: {
        associate: ["Associate", "Foundations", "Using Claude at work: asking well, checking what it answers and knowing when not to trust it."],
        developer: ["Developer", "Foundations", "Building apps with Claude: the API, tools, and when an agent is worth it."],
        architect: ["Architect", "Foundations", "Designing agent systems: subagents, Claude Code, MCP and context."],
        "architect-pro": ["Architect", "Professional", "The level above: integration, evaluation, governance and talking to the client."]
      }
    }
  }[LANG];
  var ORDER = ["associate", "developer", "architect", "architect-pro"];
  var BANK_SRC = "https://github.com/Amey-Thakur/CLAUDE-CERTIFICATIONS";
  var SRC = "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8";

  /* d: domínio (1 a 5), c: cenário, q: pergunta, o: opções (a primeira é a certa), w: porquê */
  var Q = {
    pt: [
      { d: 1, c: "Agente de apoio da Tempo Açores", q: "O agente pode devolver o dinheiro do plano premium, mas só depois de confirmar a identidade. Nos registos, em 3% das conversas devolveu sem confirmar. O que resolve?",
        o: ["Uma regra no código: o reembolso é recusado até a verificação passar", "Escrever no prompt de sistema, em maiúsculas, VERIFICA A IDENTIDADE ANTES", "Dar ao modelo exemplos de conversas em que ele verifica a identidade primeiro", "Mudar para um modelo maior, que segue melhor as instruções do prompt de sistema"],
        w: "Regras que não podem falhar ficam no código. O prompt torna o erro mais raro, mas não dá garantia nenhuma: 3% de reembolsos sem verificar continua a ser dinheiro perdido." },
      { d: 1, c: "Sistema de pesquisa com vários agentes", q: "O coordenador pede a um subagente os trilhos de São Miguel. O subagente devolve trilhos de todo o tipo, sem saber que o utilizador só quer trilhos fáceis com menos de 5 km. Porquê?",
        o: ["O subagente não vê a conversa do coordenador, só o pedido que recebe dele no momento", "O subagente usa um modelo mais fraco, que ignora as preferências do utilizador", "Falta uma memória partilhada entre os agentes com as preferências do utilizador", "O subagente chegou ao limite de contexto e deixou cair parte das instruções"],
        w: "Cada subagente começa do zero. O coordenador tem de pôr no pedido tudo o que importa: o objetivo, as restrições e o formato da resposta." },
      { d: 1, c: "O ciclo do agente", q: "O vosso código chama o modelo em ciclo e corre as ferramentas que ele pede. Qual é o sinal certo para parar?",
        o: ["A resposta já não pede ferramentas: o stop_reason não é tool_use", "O texto da resposta traz a palavra \"concluído\" a dizer que já acabou", "Ao fim de 5 voltas, o ciclo termina e devolve o que tiver", "Quando a resposta passa dos 500 caracteres, deve estar completa"],
        w: "É o stop_reason que diz se o modelo quer uma ferramenta. Procurar palavras no texto é frágil. Um limite de voltas serve de rede de segurança, não de critério para parar." },
      { d: 1, c: "Sistema de pesquisa com vários agentes", q: "O coordenador precisa da previsão e dos avisos das 9 ilhas. Cada ilha é independente das outras. Como fica mais rápido sem perder qualidade?",
        o: ["Subagentes em paralelo, um por ilha, e o coordenador junta os resumos de cada um", "Um único agente, ilha a ilha, na mesma conversa, com o contexto acumulado", "Um subagente por ilha, em cadeia, cada um a chamar o seguinte quando acaba", "Pedir as 9 ilhas numa resposta única, sem ferramentas, de memória do modelo"],
        w: "O que é independente corre em paralelo. Cada subagente gasta o seu próprio contexto e devolve só o resumo, por isso o coordenador também não fica atulhado." },
      { d: 1, c: "Agente de apoio da Tempo Açores", q: "Quando deve o agente passar a conversa a uma pessoa?",
        o: ["Quando o utilizador pede uma pessoa, ou o caso cai fora das regras", "Quando o utilizador parece irritado, ou frustrado com as respostas do agente", "Quando o modelo diz que a sua confiança na resposta está abaixo de 70%", "Quando a conversa passa das 10 mensagens sem o problema ficar resolvido"],
        w: "Um pedido explícito e um caso fora das regras são sinais objetivos. A irritação não diz se o caso é difícil, e a confiança que o modelo diz ter não é fiável." },

      { d: 2, c: "Claude Code no projeto do grupo", q: "Querem que o Claude Code saiba sempre, para todo o grupo, que o projeto usa Riverpod e que se corre flutter analyze antes de cada commit. Onde se escreve isto?",
        o: ["No CLAUDE.md na raiz do repositório, com commit no git", "No ~/.claude/CLAUDE.md de cada pessoa, copiado de um ficheiro", "No README.md, que a equipa abre ao clonar o projeto", "Numa mensagem no início de cada sessão, a lembrar as regras"],
        w: "O CLAUDE.md do projeto é lido no início de cada sessão e, estando no git, chega a todo o grupo. O que está em ~/.claude é só vosso." },
      { d: 2, c: "Claude Code no projeto do grupo", q: "O código tem de ficar sempre formatado com dart format. Já está no CLAUDE.md, mas às vezes o Claude esquece-se. O que garante que acontece?",
        o: ["Um hook que corre dart format depois de cada edição de ficheiro", "Repetir a regra três vezes no CLAUDE.md, em maiúsculas e a negrito", "Um subagente só para a formatação, chamado no fim de cada tarefa", "Pedir a formatação no fim de cada tarefa, num prompt à parte"],
        w: "O CLAUDE.md é um pedido: o modelo segue-o quase sempre. Um hook é código que corre sempre, por exemplo a seguir a cada Edit ou Write." },
      { d: 2, c: "Claude Code no CI", q: "No GitHub Actions querem que o Claude reveja cada PR e deixe um comentário. Como se corre o Claude Code num pipeline, sem ninguém a escrever?",
        o: ["claude -p \"revê este PR\" com --output-format json, num passo do workflow do GitHub", "Abrir o claude interativo num ecrã virtual e escrever-lhe por script", "Não dá: o Claude Code corre no terminal de uma pessoa a escrever", "Copiar o diff do PR para o claude.ai e colar a resposta como comentário"],
        w: "Com -p o Claude Code faz o pedido uma vez e sai, sem interação. A saída em JSON é algo que o passo seguinte do CI consegue ler." },
      { d: 2, c: "Claude Code no projeto do grupo", q: "Tarefa grande: passar a app toda de Provider para Riverpod, 40 ficheiros. O que fazem primeiro?",
        o: ["Modo de planeamento: ler o plano, corrigi-lo e depois deixar editar", "Pedir tudo de uma só vez e aceitar as alterações se os testes passarem", "Abrir 40 sessões em paralelo, uma por ficheiro, e juntá-los", "Fazer à mão, pois o Claude não é fiável em mudanças tão grandes"],
        w: "No modo de planeamento o Claude lê e propõe sem mexer em nada. Numa mudança grande, corrigir o plano custa muito menos do que corrigir 40 ficheiros." },

      { d: 3, c: "Extrair dados dos relatos", q: "De cada relato querem ilha, trilho, dificuldade e se há perigo. O JSON às vezes vem com campos em falta ou com texto à volta. O que resolve na raiz?",
        o: ["Saída estruturada com um JSON Schema que define os campos", "Escrever \"responde com JSON, por favor\" no fim do prompt", "Pôr a temperatura a 0 e o formato fica mais estável", "Cortar o texto que vem antes do primeiro { e depois do último }"],
        w: "Com saída estruturada a resposta segue o schema. Pedidos no prompt e limpezas à mão falham justamente nos casos raros." },
      { d: 3, c: "Classificar relatos", q: "O classificador confunde \"trilho fechado\" com \"trilho difícil\". Qual é a melhoria mais eficaz?",
        o: ["3 a 5 exemplos reais já classificados, com casos parecidos", "Escrever \"sê mais cuidadoso a distinguir os dois casos\" no prompt", "Passar o prompt para inglês, onde o modelo costuma distinguir melhor", "Pedir ao modelo que reveja a resposta duas vezes antes de a dar"],
        w: "Exemplos (few-shot), sobretudo dos casos de fronteira, mostram a diferença melhor do que qualquer adjetivo." },
      { d: 3, c: "Extrair dados dos relatos", q: "No schema, \"dificuldade\" é obrigatória, mas há relatos que não dizem nada sobre isso. O modelo inventa \"média\". O que fazer?",
        o: ["Aceitar null (ou \"desconhecida\") no campo e dizer quando usar", "Tirar o campo dificuldade do schema e deixar de o pedir ao modelo", "Pôr \"média\" como valor por defeito no código, que é o caso mais comum", "Repetir o pedido até vir um valor diferente de \"média\" no resultado"],
        w: "Um campo obrigatório sem saída obriga o modelo a inventar. Dar uma opção para \"não diz\" evita valores falsos." },
      { d: 3, c: "Extrair dados dos relatos", q: "O JSON veio válido, mas a data do relato é 31/02. Qual é o passo certo?",
        o: ["Validar no código e voltar a pedir, com o erro concreto", "Aceitar a data tal como veio, o JSON é válido e cumpre o schema", "Deitar o relato fora sem avisar ninguém, com a data inválida", "Repetir o pedido com o mesmo prompt, até a data vir correta"],
        w: "O schema garante a forma, não a verdade. Validar as regras do negócio e devolver o erro concreto ao modelo costuma corrigir à primeira." },

      { d: 4, c: "Ferramentas do agente", q: "O agente tem duas ferramentas, previsao e avisos, com descrições de uma linha. Às vezes chama previsao quando lhe perguntam por alertas. O que se muda primeiro?",
        o: ["As descrições: o que cada uma faz, quando usar e quando não usar, com exemplos", "Juntar as duas numa ferramenta única, com um parâmetro para o tipo", "Mudar os nomes para tool1 e tool2, que são mais curtos, simples e claros", "Tirar a ferramenta previsao, que é a que está a ser mal escolhida"],
        w: "O modelo escolhe a ferramenta pela descrição. Descrições claras, com exemplos e fronteiras, são a primeira coisa a afinar." },
      { d: 4, c: "Ferramentas do agente", q: "A API do IPMA não respondeu (timeout). O que deve a ferramenta avisos devolver ao modelo?",
        o: ["Um erro claro: o que falhou, se vale tentar de novo e a alternativa", "Uma lista vazia, como se não houvesse avisos ativos para nenhuma ilha", "Nada: lança a exceção para cima, e o agente termina ali", "Os últimos avisos guardados na cache, sem dizer que são antigos"],
        w: "Uma lista vazia parece \"não há avisos\", e isso é perigoso. Um resultado de erro com contexto deixa o modelo decidir: tentar de novo ou avisar o utilizador." },
      { d: 4, c: "MCP no projeto do grupo", q: "O grupo quer que o Claude Code de todos consulte os issues do GitHub através de um servidor MCP. Onde fica a configuração para ser partilhada?",
        o: ["No .mcp.json na raiz do projeto, com o token numa variável de ambiente", "Na configuração de utilizador de cada pessoa, com o token guardado nela mesma", "No pubspec.yaml, na secção das dependências, com o token numa variável local", "No CLAUDE.md do repositório, com o token escrito lá em texto simples"],
        w: "O .mcp.json é a configuração do projeto e vai no git. O token nunca vai: cada um tem o seu numa variável de ambiente." },
      { d: 4, c: "Sistema de pesquisa com vários agentes", q: "Um agente tem 40 ferramentas e começa a escolher mal. Qual é o melhor caminho?",
        o: ["Limitar cada agente às ferramentas de que o seu papel precisa", "Juntar mais ferramentas para cobrir também os casos raros", "Encurtar as descrições das 40 ferramentas até caberem no contexto", "Ordenar as ferramentas alfabeticamente no pedido ao modelo"],
        w: "Muitas ferramentas aumentam os erros de escolha e gastam contexto. O subagente de pesquisa não precisa da ferramenta de reembolsos." },

      { d: 5, c: "Agente de apoio da Tempo Açores", q: "Numa conversa longa, ao fim de 40 mensagens, o agente esquece o número da encomenda que o cliente deu no início. O que resolve?",
        o: ["Um bloco fixo com os factos do caso, atualizado a cada pedido", "Passar para um modelo com uma janela de contexto bem maior que a atual", "Pedir ao cliente que repita o número da encomenda, quando for preciso", "Apagar as mensagens mais antigas até a conversa encurtar"],
        w: "Nas conversas longas o que fica no meio perde-se, e os resumos perdem números exatos. Os factos críticos vão num bloco próprio em todos os pedidos." },
      { d: 5, c: "Custos e rapidez", q: "O prompt de sistema tem 6000 tokens fixos e começa com \"Hoje é 30/11/2026, 16:02\". A cache de prompts quase nunca acerta. Porquê?",
        o: ["A cache compara o início do pedido, e a hora muda logo no começo", "A cache funciona apenas com prompts escritos em inglês", "6000 tokens é pouco: a cache compensa a partir de uns 20 000 tokens", "A cache guarda o prompt apenas durante um segundo, e depois esquece-o"],
        w: "A cache funciona por prefixo: basta mudar um carácter no início para perder tudo o que vem a seguir. O fixo vai primeiro, o que muda vai para o fim." },
      { d: 5, c: "Classificar relatos", q: "O agente classificou 500 relatos e diz \"confiança alta\" em todos. Como sabem se dá para confiar?",
        o: ["Comparar com uma amostra de relatos classificada por pessoas, tipo a tipo", "Aceitar os resultados tal como estão, o modelo declara confiança alta", "Pedir-lhe para classificar tudo outra vez e ver se os resultados batem", "Ver se as justificações que dá para cada relato são longas e detalhadas"],
        w: "A confiança que o modelo diz ter não está calibrada. Mede-se contra uma amostra revista por pessoas, tipo a tipo, porque a média esconde onde falha." }
    ],
    en: [
      { d: 1, c: "Tempo Açores support agent", q: "The agent can refund the premium plan, but only after confirming the user's identity. The logs show it refunded without confirming in 3% of conversations. What fixes it?",
        o: ["A rule in the code: the refund is refused until the verification passes", "Write in the system prompt, in capitals, VERIFY IDENTITY BEFORE", "Give the model example conversations where it verifies identity first", "Switch to a bigger model that follows the system prompt instructions better"],
        w: "Rules that must never fail live in code. A prompt makes the mistake rarer but guarantees nothing: 3% of unverified refunds is still money lost." },
      { d: 1, c: "Multi-agent research system", q: "The coordinator asks a subagent for hiking trails on São Miguel. The subagent returns all kinds of trails, unaware the user only wants easy trails under 5 km. Why?",
        o: ["The subagent cannot see the coordinator's chat, just the request it gets", "The subagent uses a weaker model that ignores the user's preferences", "A shared memory between the agents, holding the user's preferences, is missing", "The subagent hit the context limit and dropped part of the instructions"],
        w: "Every subagent starts from scratch. The coordinator has to put everything that matters in the request: the goal, the constraints and the answer format." },
      { d: 1, c: "The agent loop", q: "Your code calls the model in a loop and runs the tools it asks for. What is the right signal to stop?",
        o: ["The response no longer requests tools: stop_reason is not tool_use", "The response text contains the word \"done\", saying it has finished", "After 5 turns, the loop ends and returns what it has by then", "When the response goes past 500 characters, it must be complete"],
        w: "stop_reason is what tells you whether the model wants a tool. Searching the text for words is fragile. A round limit is a safety net, not the stopping rule." },
      { d: 1, c: "Multi-agent research system", q: "The coordinator needs the forecast and warnings for all 9 islands. Each island is independent of the others. What is fastest without losing quality?",
        o: ["Subagents in parallel, one per island, and the coordinator merges each summary", "A single agent, island by island, in the same conversation, with accumulated context", "One subagent per island, in a chain, each calling the next when it finishes", "Ask for the 9 islands in a single answer, without tools, from the model's memory"],
        w: "Independent work runs in parallel. Each subagent spends its own context and returns only the summary, so the coordinator does not get cluttered either." },
      { d: 1, c: "Tempo Açores support agent", q: "When should the agent hand the conversation to a person?",
        o: ["When the user asks for a person, or the case is outside the agent's rules", "When the user seems annoyed, or frustrated with the agent's replies", "When the model says its confidence in the answer is below 70%", "When the conversation passes 10 messages without the problem being resolved"],
        w: "An explicit request and a case outside the rules are objective signals. Annoyance does not tell you the case is hard, and the confidence the model reports is not reliable." },

      { d: 2, c: "Claude Code in the group project", q: "You want Claude Code to always know, for the whole group, that the project uses Riverpod and that flutter analyze runs before every commit. Where do you write this?",
        o: ["In the CLAUDE.md at the repository root, committed to git", "In each person's own ~/.claude/CLAUDE.md, copied from a common file", "In the README.md, which the team opens when cloning the project", "In a message at the start of each session, reminding the rules"],
        w: "The project CLAUDE.md is read at the start of every session and, being in git, reaches the whole group. What is in ~/.claude is yours alone." },
      { d: 2, c: "Claude Code in the group project", q: "Code must always be formatted with dart format. It is already in CLAUDE.md, but Claude sometimes forgets. What guarantees it happens?",
        o: ["A hook that runs dart format right after each file edit", "Repeat the rule three times in CLAUDE.md, in capitals and bold", "A dedicated subagent for formatting, called at the end of each task", "Ask for formatting at the end of each task, in a separate prompt"],
        w: "CLAUDE.md is a request: the model follows it almost always. A hook is code that always runs, for example after every Edit or Write." },
      { d: 2, c: "Claude Code in CI", q: "In GitHub Actions you want Claude to review every PR and leave a comment. How do you run Claude Code in a pipeline, with nobody typing?",
        o: ["claude -p \"review this PR\" with --output-format json, in a workflow step", "Open interactive claude in a virtual screen and type into it by script", "It is not possible: Claude Code runs in the terminal of a person typing", "Copy the PR diff into claude.ai and paste the answer as a comment"],
        w: "With -p Claude Code runs the request once and exits, with no interaction. JSON output is something the next CI step can read." },
      { d: 2, c: "Claude Code in the group project", q: "Big task: move the whole app from Provider to Riverpod, 40 files. What do you do first?",
        o: ["Planning mode: read the plan, fix it, then allow edits", "Ask for everything at once and accept the changes if the tests pass", "Open 40 sessions in parallel, one per file, and merge the result", "Do it by hand, as Claude is not reliable on changes this large"],
        w: "In plan mode Claude reads and proposes without touching anything. On a big change, fixing the plan costs far less than fixing 40 files." },

      { d: 3, c: "Extracting data from reports", q: "From each user report you want island, trail, difficulty and whether there is danger. The JSON sometimes comes back with missing fields or text around it. What fixes this at the root?",
        o: ["Structured output with a JSON Schema that defines the fields", "Write \"reply in JSON, please\" at the end of your prompt", "Set the temperature to 0 and the format becomes more stable", "Strip any text before the first { and after the last }"],
        w: "With structured output the response follows the schema. Requests in the prompt and manual clean-up fail exactly on the rare cases." },
      { d: 3, c: "Classifying reports", q: "The classifier mixes up \"trail closed\" and \"trail hard\". What is the most effective improvement?",
        o: ["3 to 5 real examples already classified, with similar cases", "Write \"be more careful telling the two cases apart\" in the prompt", "Put the prompt in English, where the model tells them apart better", "Ask the model to review its answer twice before giving it"],
        w: "Examples (few-shot), especially of the borderline cases, show the difference better than any adjective." },
      { d: 3, c: "Extracting data from reports", q: "In the schema \"difficulty\" is required, but some reports say nothing about it. The model makes up \"medium\". What do you do?",
        o: ["Accept null (or \"unknown\") in the field and say when to use it", "Remove the difficulty field from the schema and stop asking the model for it", "Set \"medium\" as the default value in the code, the most common case", "Repeat the request until the result shows a value other than \"medium\""],
        w: "A required field with no way out forces the model to invent. Giving it an option for \"not stated\" avoids false values." },
      { d: 3, c: "Extracting data from reports", q: "The JSON is valid, but the report date is 31/02. What is the right step?",
        o: ["Validate in code and ask again, with the concrete error", "Accept the date as it came, the JSON is valid and meets the schema", "Throw the report away without telling anyone, with the invalid date", "Repeat the request with the same prompt, until the date comes out right"],
        w: "The schema guarantees the shape, not the truth. Validating the business rules and sending the concrete error back usually fixes it on the first retry." },

      { d: 4, c: "The agent's tools", q: "The agent has two tools, forecast and warnings, with one-line descriptions. Sometimes it calls forecast when asked about alerts. What do you change first?",
        o: ["The descriptions: what each does, when to use it and when not to", "Merge the two into a single tool, with a parameter for the type", "Rename them to tool1 and tool2, which are shorter and simpler", "Remove the forecast tool, which is the one chosen wrongly"],
        w: "The model picks a tool by its description. Clear descriptions, with examples and boundaries, are the first thing to tune." },
      { d: 4, c: "The agent's tools", q: "The IPMA API did not answer (timeout). What should the warnings tool return to the model?",
        o: ["A clear error: what failed, if a retry is worthwhile and the alternative", "An empty list, as if there were no active warnings for any island", "Nothing: throw the exception upward, and the agent ends there", "The last warnings stored in the cache, without saying that they are old ones"],
        w: "An empty list looks like \"no warnings\", which is dangerous. An error result with context lets the model decide: retry, or tell the user." },
      { d: 4, c: "MCP in the group project", q: "The group wants everyone's Claude Code to read the GitHub issues through an MCP server. Where does the shared configuration go?",
        o: ["In .mcp.json at the project root, with the token in an environment variable", "In each person's user configuration, with the token stored there", "In pubspec.yaml, in the dependencies section, with the token in a variable", "In the repository's CLAUDE.md, with the token written there in plain text for all"],
        w: ".mcp.json is the project configuration and goes into git. The token never does: everyone keeps theirs in an environment variable." },
      { d: 4, c: "Multi-agent research system", q: "An agent has 40 tools and starts picking the wrong ones. What is the best way forward?",
        o: ["Give each agent the tools its own role requires, and no others", "Add more tools, to cover the rare cases too, as a safety net", "Shorten the descriptions of the 40 tools until they fit the context", "Sort the tools alphabetically in the request to the model"],
        w: "Many tools mean more wrong picks and more context spent. The research subagent does not need the refund tool." },

      { d: 5, c: "Tempo Açores support agent", q: "In a long conversation, after 40 messages, the agent forgets the order number the customer gave at the start. What fixes it?",
        o: ["A fixed block with the case facts, updated on each request", "Move to a model with a much bigger context window than the current one", "Ask the customer to repeat the order number, when needed", "Delete the oldest messages until the conversation gets shorter"],
        w: "In long conversations what sits in the middle gets lost, and summaries lose exact numbers. Critical facts go in their own block in every request." },
      { d: 5, c: "Cost and speed", q: "The system prompt has 6000 fixed tokens and starts with \"Today is 30/11/2026, 16:02\". The prompt cache almost never hits. Why?",
        o: ["The cache compares the start of the request, and the time changes up front", "The cache works with prompts written in English, not other languages", "6000 tokens is little: the cache pays off from around 20,000 tokens", "The cache keeps the prompt for just a second, and then forgets it"],
        w: "The cache works by prefix: one changed character at the start loses everything after it. Fixed content first, changing content at the end." },
      { d: 5, c: "Classifying reports", q: "The agent labelled 500 reports and says \"high confidence\" on all of them. How do you know whether to trust it?",
        o: ["Compare with a sample of reports classified by people, type by type", "Accept the results as they are, the model declares high confidence", "Ask it to classify everything again and see whether the results match", "Check whether the justifications it gives for each report are long and detailed"],
        w: "The confidence the model reports is not calibrated. You measure it against a sample reviewed by people, type by type, because the average hides where it fails." }
    ]
  }[LANG];

  /* Tema: claro ou escuro como o sistema, a não ser que a pessoa tenha escolhido no botão. */
  var THEME_KEY = "pdm-quiz-theme", LIGHT = window.matchMedia("(prefers-color-scheme: light)");
  var ROOT = document.documentElement, META = document.querySelector('meta[name="theme-color"]');
  function isLight() { return ROOT.classList.contains("light") || (!ROOT.classList.contains("dark") && LIGHT.matches); }
  function applyTheme(t) {
    ROOT.classList.toggle("light", t === "light"); ROOT.classList.toggle("dark", t === "dark");
    if (META) META.setAttribute("content", isLight() ? "#f5f6f8" : "#0b0f14");
    Array.prototype.forEach.call(document.querySelectorAll(".theme"), function (b) { b.textContent = isLight() ? T.dark : T.light; });
  }
  function themeLink() { return '<a href="#" class="theme">' + (isLight() ? T.dark : T.light) + "</a>"; }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".theme");
    if (!b) return;
    e.preventDefault();
    var t = isLight() ? "dark" : "light";
    try { localStorage.setItem(THEME_KEY, t); } catch (err) {}
    applyTheme(t);
  });
  if (LIGHT.addEventListener) LIGHT.addEventListener("change", function () { applyTheme(null); try { applyTheme(localStorage.getItem(THEME_KEY)); } catch (err) {} });

  /* Projeção: ecrã grande com rato. A letra base cresce até o ecrã ficar cheio. */
  var PROJ = window.matchMedia("(min-width: 900px) and (hover: hover)");
  var fitTo = null;
  function proj() { return PROJ.matches; }
  function fits(last) {
    if (app.scrollWidth > app.clientWidth + 1) return false;
    if (document.documentElement.scrollHeight > window.innerHeight) return false;
    return !last || last.getBoundingClientRect().bottom + window.scrollY <= window.innerHeight - 12;
  }
  function fit() {
    document.documentElement.classList.toggle("proj", proj());
    if (!proj() || !fitTo) { app.style.removeProperty("--fs"); return; }
    var lo = 14, hi = 140;
    for (var n = 0; n < 12; n++) {
      var mid = (lo + hi) / 2;
      app.style.setProperty("--fs", mid + "px");
      if (fits(fitTo())) lo = mid; else hi = mid;
    }
    /* A quebra de linha nem sempre é monótona: confirmar o tamanho final e descer até caber. */
    var fs = Math.floor(lo);
    app.style.setProperty("--fs", fs + "px");
    while (fs > 14 && !fits(fitTo())) app.style.setProperty("--fs", --fs + "px");
  }
  window.addEventListener("resize", fit);
  if (PROJ.addEventListener) PROJ.addEventListener("change", fit);

  var LET = ["A", "B", "C", "D"];
  var ROM = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
  function $(s, r) { return (r || document).querySelector(s); }
  function el(h) { var t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstChild; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* Baralhos de uma certificação: a Architect abre com as nossas 20 (key "" por compatibilidade),
     depois os 4 conjuntos do banco; na Developer, os de Anas Riad ficam em "Mais treino" (keys -setN, como antes). */
  function decksOf(c) {
    var out = [];
    if (c === "architect") out.push({ key: "", qs: Q, name: T.pdm, sub: T.pdmSub, cert: c, pdm: true });
    if (BANK[c]) BANK[c].sets.forEach(function (s, n) { out.push({ key: "-" + c + "-" + (n + 1), qs: s, name: T.set + " " + ROM[n], cert: c, fixed: true }); });
    return out;
  }
  function extrasOf(c) {
    if (c !== "developer") return [];
    return (window.PDM_QUIZ_SETS || []).map(function (st, n) {
      return { key: "-set" + (n + 1), qs: st.qs, name: "Extra " + ROM[n], cert: c, extra: true, color: (n % 5) + 1 };
    });
  }
  Q.forEach(function (q) { q.a = [0]; });
  var DECKS = CERT ? decksOf(CERT) : [], EXTRAS = CERT ? extrasOf(CERT) : [];
  var D = DECKS[0], QS = D ? D.qs : [];

  /* Domínio de uma pergunta: nome, peso na prova e cor. */
  function domInfo(q, dk) {
    dk = dk || D;
    if (dk.extra) return { key: q.d, name: q.d, w: 0, c: dk.color };
    var i = dk.pdm ? q.d - 1 : q.d, d = BANK[dk.cert].domains[i];
    return { key: i, name: d[LANG], w: d.w, c: (i % 5) + 1 };
  }

  /* Estado: ordem das perguntas, ordem das opções de cada uma, respostas dadas (índices originais das opções). */
  var S = null;
  function keyOf(dk) { return KEY + dk.key; }
  function save() { try { localStorage.setItem(keyOf(D), JSON.stringify(S)); } catch (e) {} }
  function load(dk) {
    try {
      var s = JSON.parse(localStorage.getItem(keyOf(dk)));
      if (s && s.order && s.order.length === dk.qs.length) {
        s.ans = s.ans.map(function (a) { return typeof a === "number" ? [a] : a; });
        return s;
      }
    } catch (e) {}
    return null;
  }
  function use(dk) { D = dk; QS = dk.qs; }
  function fresh() {
    S = { order: shuffle(QS.map(function (_, i) { return i; })), ops: QS.map(function () { return D.fixed ? [0, 1, 2, 3] : shuffle([0, 1, 2, 3]); }), ans: [], i: 0 };
    save();
  }
  function ok(q, a) { return !!a && a.length === q.a.length && a.every(function (x) { return q.a.indexOf(x) >= 0; }); }
  function hitsOf(s, dk) { return s.ans.filter(function (a, k) { return ok(dk.qs[s.order[k]], a); }).length; }
  function scoreOf(h, n) { return Math.round(100 + 900 * h / n); }
  function start(dk) { use(dk); fresh(); ask(); }
  function resume(dk, s) { use(dk); S = s; S.ans.length >= QS.length ? result() : ask(); }
  function open(dk) { var s = load(dk); s && s.ans.length ? resume(dk, s) : start(dk); }
  function subOf(dk, s) {
    if (s && s.ans.length >= dk.qs.length) return scoreOf(hitsOf(s, dk), dk.qs.length) + " / 1000";
    if (s && s.ans.length) return s.ans.length + " / " + dk.qs.length;
    return dk.sub || dk.qs.length + " " + T.qs;
  }
  function dots(n) { var h = '<div class="dots">'; for (var i = 0; i < n; i++) h += "<i></i>"; return h + "</div>"; }
  function setBtn(dk, color) {
    var s = load(dk);
    var b = el('<button type="button" class="set" style="--c:var(--d' + color + ')"><b>' + dk.name + '</b><span class="num">' + subOf(dk, s) + "</span></button>");
    b.addEventListener("click", function () { open(dk); });
    return b;
  }
  function fitIntro(v) {
    fitTo = function () {
      var best = null;
      v.querySelectorAll(".qr, .intro > :last-child").forEach(function (e) { if (!best || e.getBoundingClientRect().bottom > best.getBoundingClientRect().bottom) best = e; });
      return best;
    };
    window.scrollTo(0, 0);
    fit();
  }

  /* Página de entrada: as quatro certificações, da mais fácil à mais difícil. */
  function hub() {
    app.removeAttribute("data-d");
    app.innerHTML = "";
    var v = el('<section class="intro hub">' + dots(5) + "<h1>" + T.hubTitle + "</h1><p>" + T.hubIntro + "</p>" +
      '<div class="certs"></div><div class="qr"><img alt="QR" src="' + app.getAttribute("data-qr") + '"></div>' +
      '<p class="small">' + T.creditHub + ' <a href="' + BANK_SRC + '" target="_blank" rel="noopener">GitHub</a> · <a href="' + SRC + '" target="_blank" rel="noopener">Anas Riad</a></p>' +
      '<p class="small"><a href="' + app.getAttribute("data-other") + '">' + T.other + "</a> · " + themeLink() + "</p></section>");
    var box = $(".certs", v);
    ORDER.forEach(function (c, n) {
      var tx = T.certs[c], decks = decksOf(c), tot = 0, done = 0, best = 0;
      decks.forEach(function (dk) {
        var s = load(dk);
        tot += dk.qs.length;
        if (s) done += Math.min(s.ans.length, dk.qs.length);
        if (s && s.ans.length >= dk.qs.length) best = Math.max(best, scoreOf(hitsOf(s, dk), dk.qs.length));
      });
      var prog = best ? T.best + " " + best + " / 1000" : done ? done + " " + T.of + " " + tot + " " + T.doneOf : tot + " " + T.qs;
      var lv = ""; for (var i = 0; i < 4; i++) lv += i <= n ? "<i class=on></i>" : "<i></i>";
      box.appendChild(el('<a class="cert" href="' + c + '/" style="--c:var(--d' + (n + 1) + ')">' +
        '<span class="lv">' + lv + "</span><b>" + tx[0] + " <small>" + tx[1] + "</small></b><span class=desc>" + tx[2] + '</span><span class="prog num">' + prog + "</span></a>"));
    });
    app.appendChild(v);
    fitIntro(v);
  }

  /* Página de uma certificação. */
  function intro() {
    var tx = T.certs[CERT], b = BANK[CERT];
    var next = null, tot = 0;
    DECKS.forEach(function (dk) { tot += dk.qs.length; var s = load(dk); if (!next && s && s.ans.length < dk.qs.length) next = dk; });
    if (!next) DECKS.forEach(function (dk) { if (!next && !load(dk)) next = dk; });
    if (!next) next = DECKS[0];
    var prev = load(next);
    app.removeAttribute("data-d");
    app.innerHTML = "";
    var v = el('<section class="intro">' + dots(5) +
      "<h1>" + tx[0] + " <small>" + tx[1] + "</small></h1><p>" + tx[2] + "</p>" +
      '<ul class="facts"><li><b class="num">' + tot + "</b>" + T.f1 + '</li><li><b class="num">' + b.domains.length + "</b>" + T.f2 +
      '</li><li><b class="num">720</b>' + T.f3 + '</li><li><b class="num">2 min</b>' + T.f4 + "</li></ul>" +
      '<button class="go" type="button">' + (prev && prev.ans.length ? T.resume : T.go) + " · " + next.name + "</button>" +
      '<div class="qr"><img alt="QR" src="' + app.getAttribute("data-qr") + '"></div>' +
      '<h3 class="setsT">' + T.setsT + '</h3><div class="sets main"></div>' +
      (EXTRAS.length ? '<div class="more"><h2>' + T.more + "</h2><p>" + T.moreTxt + ' <a href="' + SRC + '" target="_blank" rel="noopener">' + T.src + '</a></p><div class="sets extra"></div></div>' : "") +
      '<p class="small">' + (T.enNote ? T.enNote + " " : "") + T.credit + ' <a href="' + BANK_SRC + '" target="_blank" rel="noopener">GitHub</a></p>' +
      '<p class="small"><a href="' + app.getAttribute("data-hub") + '">' + T.all + '</a> · <a href="' + app.getAttribute("data-other") + '">' + T.other + "</a> · " + themeLink() + "</p></section>");
    $(".go", v).addEventListener("click", function () { open(next); });
    var ms = $(".sets.main", v);
    DECKS.forEach(function (dk, n) { ms.appendChild(setBtn(dk, (n % 5) + 1)); });
    var es = $(".sets.extra", v);
    EXTRAS.forEach(function (dk) { es.appendChild(setBtn(dk, dk.color)); });
    app.appendChild(v);
    fitIntro(v);
  }

  function top(n) {
    var hits = hitsOf(S, D);
    return '<div class="top"><button type="button" class="chip home">' + T.home + '</button><span class="chip">' + D.name + ' · <b class="num">' + n + "</b> " + T.of + " " + QS.length + '</span><span class="chip"><b class="num">' + hits + "</b> " + T.hits + "</span></div>" +
      '<div class="bar"><i style="width:' + Math.round(100 * S.ans.length / QS.length) + '%"></i></div>';
  }
  function wireTop() { var h = app.querySelector(".top .home"); if (h) h.addEventListener("click", intro); }
  function domName(q) { return domInfo(q).name; }

  function ask() {
    var k = S.i, qi = S.order[k], q = QS[qi], done = S.ans.length > k, multi = q.a.length > 1, picked = [];
    app.setAttribute("data-d", domInfo(q).c);
    app.innerHTML = top(k + 1);
    wireTop();
    var v = el('<section class="q"><div class="dom">' + esc(domName(q)) + "</div>" + (q.c ? '<div class="cen">' + esc(q.c) + "</div>" : "") +
      "<h2>" + esc(q.q) + "</h2>" + (multi ? '<div class="pick">' + T.pick2 + "</div>" : "") + '<ol class="ops"></ol></section>');
    var ol = $(".ops", v);
    S.ops[qi].forEach(function (oi, pos) {
      var b = el('<li><button type="button" data-o="' + oi + '"><span class="l">' + LET[pos] + "</span><span>" + esc(q.o[oi]) + "</span></button></li>");
      var bt = $("button", b);
      bt.addEventListener("click", function () {
        if (S.ans.length > k) return;
        if (multi) {
          var at = picked.indexOf(oi);
          if (at >= 0) { picked.splice(at, 1); bt.classList.remove("sel"); return; }
          picked.push(oi); bt.classList.add("sel");
          if (picked.length < q.a.length) return;
        } else picked = [oi];
        S.ans[k] = picked.slice().sort(); save(); reveal(v, q, S.ans[k], k);
      });
      ol.appendChild(b);
    });
    if (proj() && !done) {
      v.appendChild(el('<div class="why ph"><b>' + T.right + "</b>" + esc(q.w) + "</div>"));
      v.appendChild(el('<button class="next ph" type="button" tabindex="-1">' + T.next + "</button>"));
    }
    app.appendChild(v);
    fitTo = function () { return null; };
    if (done) reveal(v, q, S.ans[k], k);
    else fit();
    window.scrollTo(0, 0);
  }

  function reveal(v, q, chosen, k) {
    v.querySelectorAll(".ops button").forEach(function (b) {
      var o = +b.getAttribute("data-o");
      b.disabled = true;
      b.classList.remove("sel");
      if (q.a.indexOf(o) >= 0) b.classList.add("right");
      else if (chosen.indexOf(o) >= 0) b.classList.add("wrong");
      else b.classList.add("dim");
    });
    v.querySelectorAll(".ph").forEach(function (p) { p.remove(); });
    var good = ok(q, chosen);
    v.appendChild(el('<div class="why"><b class="' + (good ? "ok" : "bad") + '">' + (good ? T.right : T.wrong) + "</b>" + esc(q.w) + "</div>"));
    var last = k === QS.length - 1;
    var nx = el('<button class="next" type="button">' + (last ? T.last : T.next) + "</button>");
    nx.addEventListener("click", function () { if (last) { result(); } else { S.i = k + 1; save(); ask(); } });
    v.appendChild(nx);
    var t = app.querySelector(".top"); if (t) { var n = el("<div>" + top(k + 1) + "</div>"); app.replaceChild(n.firstChild, t); app.replaceChild(n.firstChild, app.querySelector(".bar")); wireTop(); }
    fitTo = function () { return null; };
    fit();
    if (!proj()) nx.scrollIntoView({ behavior: "smooth", block: "end" });
  }

  function result() {
    var hits = 0, per = {}, tot = {}, info = {}, keys = [], miss = [];
    S.order.forEach(function (qi, k) {
      var q = QS[qi], d = domInfo(q);
      if (!(d.key in tot)) { tot[d.key] = 0; per[d.key] = 0; info[d.key] = d; keys.push(d.key); }
      tot[d.key]++;
      if (ok(q, S.ans[k])) { hits++; per[d.key]++; } else miss.push({ q: q, a: S.ans[k] || [] });
    });
    var score = scoreOf(hits, QS.length), pass = score >= 720;
    app.removeAttribute("data-d");
    app.innerHTML = "";
    var v = el('<section class="res"><div class="score num">' + score + "<small>/ 1000</small></div>" +
      '<div class="verdict ' + (pass ? "ok" : "bad") + '">' + (pass ? T.pass : T.fail) + "</div>" +
      "<p>" + D.name + ". " + hits + " " + T.of + " " + QS.length + " " + T.hits + ". " + T.scaleNote + "</p>" +
      "<h3>" + T.byDom + '</h3><div class="doms"></div><h3>' + T.review + '</h3><div class="rev"></div>' +
      '<button class="ghost again" type="button">' + T.again + '</button><button class="ghost home" type="button">' + T.home + "</button></section>");
    var ds = $(".doms", v);
    if (D.extra) keys.sort(function (a, b) { return tot[b] - tot[a]; });
    else keys.sort(function (a, b) { return a - b; });
    keys.forEach(function (key) {
      var d = info[key], t = tot[key], h = per[key], p = t ? h / t : 0;
      var label = esc(d.name) + (d.w ? " · " + d.w + "%" : "");
      ds.appendChild(el('<div class="d" style="--c:var(--d' + d.c + ')"><div class="t"><span>' + label + '</span><span class="num">' + h + "/" + t + '</span></div><div class="bar"><i style="width:' + Math.round(100 * p) + '%"></i></div></div>'));
    });
    var rv = $(".rev", v);
    if (!miss.length) rv.appendChild(el("<p>" + T.none + "</p>"));
    miss.forEach(function (m) {
      var mine = m.a.map(function (o) { return esc(m.q.o[o]); }).join(" + ");
      var good = m.q.a.map(function (o) { return esc(m.q.o[o]); }).join(" + ");
      rv.appendChild(el('<div class="item"><div>' + esc(m.q.q) + '</div><div class="w">' + T.yours + mine + '</div><div class="a">' + (m.q.a.length > 1 ? T.answers : T.answer) + good + "</div></div>"));
    });
    var dk = D;
    $(".again", v).addEventListener("click", function () { start(dk); });
    $(".home", v).addEventListener("click", intro);
    fitTo = null;
    app.appendChild(v);
    fit();
    window.scrollTo(0, 0);
  }

  try { applyTheme(localStorage.getItem(THEME_KEY)); } catch (err) { applyTheme(null); }
  if (CERT && DECKS.length) intro(); else hub();
})();
