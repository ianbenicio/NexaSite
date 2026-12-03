// Conteúdo central do site. Cada bloco cita a fonte na Doutrina/Portfólio/Método.
// Regra (D-007, D-017): nada de caso, cliente, número ou contato inventado. Campo sem fonte fica entre colchetes.

export const SITE = {
  nome: "Nexa Inteligência Educacional",
  assinatura: "Processos antes da tecnologia.",
  descricao:
    "Parceira de redes públicas e escolas particulares na chegada da IA. Organizamos o processo, formamos a equipe e só então escolhemos a ferramenta.",
  // Doutrina 1.7 / Pontos a ver 7: domínio, e-mail e WhatsApp ainda em aberto.
  url: "https://nexaie.com.br",
  contato: {
    email: "contato@nexaie.com.br" as string | null, // repassado ao Gmail via Cloudflare Email Routing
    whatsapp: "5586994903720" as string | null,
    emailRotulo: "[E-mail institucional]",
    whatsappRotulo: "[WhatsApp]",
    cidade: "Teresina · Piauí",
    cnpj: "66.284.551/0001-32",
  },
};

/**
 * Status regulatório (D-009). Conferido em 03/12/2026 no MEC Normas: Resolução CNE/CP nº 1, de 11/11/2026,
 * publicada em 12/11/2026. Art. 41: vedações; art. 46: 12 meses contados da publicação para a adequação,
 * sem prejuízo da aplicação imediata das vedações; art. 47: vigor na publicação. Prazo legal ≠ duração do serviço.
 * Decisão do Ian (03/12/2026): o site não mostra data nem contagem de meses, para não precisar atualizar todo mês.
 */
export const CNE = {
  curto: "diretrizes do CNE",
  ato: "Resolução CNE/CP nº 1/2026",
  url: "https://mecnormas.mec.gov.br/pesquisa/detalhar/15979",
  frase: "A Resolução CNE/CP nº 1/2026 já está em vigor: as vedações valem desde a publicação, e o prazo para adequar políticas, práticas e contratos já está correndo.",
};

export const NAV = [
  { href: "/", rotulo: "Home" },
  { href: "/redes-escolares", rotulo: "Redes" },
  { href: "/servicos", rotulo: "Serviços" },
  { href: "/conteudos", rotulo: "Conteúdo" },
  { href: "/sobre", rotulo: "Sobre" },
];

// Doutrina 5.2 · números de adoção, sempre com a fonte primária, a edição e a população (conferidos em 03/12/2026, Story 1.4).
// Número de mercado mostra a necessidade; não prova resultado da Nexa.
export const DADOS = [
  { valor: "22%", texto: "dos gestores escolares dizem que a escola tem guia de orientações sobre o uso de IA.", fonte: "TIC Educação 2025, Cetic.br", url: "https://cetic.br/media/pdf/analises/20260804094932_pt_br_tic_educacao_2025_coletiva_de_imprensa.pdf" },
  { valor: "53%", texto: "dos gestores escolares já usam IA generativa em atividades de gestão.", fonte: "TIC Educação 2025, Cetic.br", url: "https://cetic.br/media/pdf/analises/20260804094932_pt_br_tic_educacao_2025_coletiva_de_imprensa.pdf" },
  { valor: "56%", texto: "dos professores usaram IA no trabalho nos 12 meses anteriores à pesquisa.", fonte: "OCDE, TALIS 2024", url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/10/results-from-talis-2024-country-notes_eafd703e/brazil_a621eeaa/1e93d3b5-en.pdf" },
];

// Home · "Por que agora": evidências de que o uso cresce mais rápido que a orientação e a formação.
// Só dado publicado, com fonte; nenhum número inventado (D-007). Conferidos em 03/12/2026 (Story 1.5).
export const EVIDENCIAS = [
  { valor: "48%", texto: "dos estudantes brasileiros de 15 anos usam chatbots de IA para ajudar a aprender pelo menos uma vez por semana. Só 11% nunca ou quase nunca usam.", fonte: "OCDE, PISA 2025", url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/09/pisa-2025-results-volume-i-country-notes_88d1164e/brazil_6cc1576c/d65ba095-en.pdf" },
  { valor: "39%", texto: "dos professores brasileiros relatam alta necessidade de formação para usar IA no ensino.", fonte: "OCDE, TALIS 2024", url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/10/results-from-talis-2024-country-notes_eafd703e/brazil_a621eeaa/1e93d3b5-en.pdf" },
  { valor: "17% a menos", texto: "na nota de alunos do ensino médio que praticaram matemática com o ChatGPT liberado e depois fizeram a prova sem IA, comparados a quem nunca usou. Uma versão que dava dicas em vez de respostas evitou a maior parte da perda.", fonte: "Bastani et al., PNAS, 2025", url: "https://doi.org/10.1073/pnas.2422633122" },
];

// Escolas particulares · "Adaptar não é comprar ferramenta." (McKinsey, conferido em 03/12/2026, Story 1.5).
export const MCKINSEY_FLUXO = {
  frase: "Na pesquisa global da McKinsey de 2026, quase três quartos das empresas que mais tiram resultado da IA redesenharam o processo de trabalho, em vez de encaixar a IA no antigo. Entre as demais, só um quarto.",
  fonte: "McKinsey, The state of AI in 2026",
  url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai",
};

// Doutrina 5.1 · uma mensagem, três falas.
export const FALAS = {
  trinta:
    "A IA já está na sua escola, ou na sua rede, e quase sempre sem regra. As diretrizes do CNE já estão em vigor, e o prazo para organizar isso é curto. A Nexa começa pelo processo, forma a equipe e só então implementa a ferramenta.",
  b2g: "O prazo já corre: sua rede precisa ter governança de IA, letramento no currículo e formação docente. Entregamos a diretriz, o plano de adequação e a formação com relatório de evidência, com planilha aberta e prazo claro.",
  b2b: "Sua escola vai ter uma resposta clara sobre IA quando a família perguntar, e uma equipe que usa IA para devolver tempo ao professor, não para substituí-lo.",
};

// Guia 4.1 · Slides "Como trabalhamos": quatro etapas, nesta ordem.
export const ETAPAS_CURTAS = [
  { nome: "Escutar", texto: "A rotina de quem vai usar, em camadas: direção, coordenação e professores.", icone: "dialogo" },
  { nome: "Desenhar", texto: "O processo, com etapas e responsáveis, junto de quem executa.", icone: "processos" },
  { nome: "Formar", texto: "A equipe, com prática em cima do trabalho real, não da ferramenta isolada.", icone: "formacao" },
  { nome: "Escolher", texto: "A ferramenta e o acompanhamento: usar o que existe, contratar ou construir.", icone: "tecnologia" },
] as const;

// Portfólio v3 · D-071 (01/12/2026). Três produtos, os mesmos nos dois públicos: Start, Core, Update.
// No site, nunca "Nível 0–3" (D-070) nem preço (D-025). As frases de situação da D-070 continuam.
export const PRODUTOS = {
  start: {
    id: "start", nome: "Start", situacao: "Queremos entender por onde começar.",
    oque: "Uma leitura curta, uma conversa e uma devolutiva sobre a sua escola ou a sua rede.",
    gera: "Uma página com o que já funciona, uma rotina olhada passo a passo e por onde começar.",
  },
  core: {
    id: "core", nome: "Core",
    oque: "O trabalho principal, em duas fases, num só contrato.",
    fases: [
      {
        id: "fase-1", nome: "Fase 1 · Organizar", situacao: "A IA já entrou na escola sem regra. Cada mês no improviso pesa mais.",
        gera: "Até 3 rotinas olhadas passo a passo, o mapa de pessoas, a política ou diretriz de IA nascida das rotinas e o registro das ferramentas em uso.",
      },
      {
        id: "fase-2", nome: "Fase 2 · Implementar", situacao: "A política existe, mas a rotina segue igual. Documento que não vira rotina vai para a gaveta.",
        gera: "Rotina redesenhada com quem executa, equipe formada na rotina nova, multiplicadores, encontro de troca entre pares, ferramenta em uso e medição.",
      },
    ],
    decisao: "Ao fim da Fase 1, você recebe a política ou diretriz e o desenho da Fase 2. Decide por escrito se segue. Se parar aí, fica com o documento pronto.",
  },
  update: {
    id: "update", nome: "Update", situacao: "Já funciona e queremos manter.",
    oque: "Acompanha a evolução com organização: o que deu certo, o que não funcionou e como crescer a partir disso.",
    gera: "Alertas quando as regras mudam, confirmação do que segue em uso, evolução da rotina e indicadores de resultado a cada trimestre.",
  },
} as const;

// Método 1 (Ciclo Nexa) reagrupado pelas fases do Core (D-062, D-063, D-071). A conversa inicial virou o Start.
export const PASSOS = [
  { nome: "Escuta em camadas", texto: "Direção, coordenação e professores, cada camada em separado. Ao menos uma conversa presencial. Registro em até 48 horas.", artefato: "Ficha de registro por camada", fase: "fase-1" },
  { nome: "Cruzamento e leitura", texto: "Trabalho interno da Nexa: cruzamos o que cada camada disse. Toda prioridade precisa de apoio em pelo menos duas camadas.", artefato: "Matriz de prioridades", fase: "fase-1", interno: true },
  { nome: "Pessoas e ferramentas", texto: "Quem já experimenta, quem precisa de apoio e quem decide. E a lista do que já existe na instituição e de como é usado.", artefato: "Mapa de pessoas e registro das ferramentas em uso", fase: "fase-1" },
  { nome: "Devolutiva e pactuação", texto: "Apresentamos a leitura e a instituição escolhe as prioridades, por escrito.", artefato: "Ata de prioridades", fase: "fase-1", marco: 1 },
  { nome: "Entrega da política ou diretriz", texto: "Política de IA da escola com versão para famílias, ou diretriz da rede com plano de adequação até o prazo do CNE. Junto, o desenho da Fase 2.", artefato: "Documento aprovado", fase: "fase-1", marco: 2 },
  { nome: "Redesenho da rotina", texto: "Com quem executa a rotina. Passa quando essa pessoa diz que consegue trabalhar assim na semana seguinte.", artefato: "Mapa da rotina", fase: "fase-2" },
  { nome: "Equipar", texto: "Usar o que já existe, contratar por curadoria ou construir. Opções comparadas com critérios abertos.", artefato: "Comparativo de ferramentas", fase: "fase-2" },
  { nome: "Formar e medir", texto: "Formação na rotina nova, com multiplicadores da própria instituição e um encontro de troca entre pares fixo na agenda. Medição com o campo “o que não melhorou”.", artefato: "Relatório de evidência", fase: "fase-2", marco: 3 },
] as const;

// Doutrina 1.3 · valores como regras.
export const VALORES = [
  { valor: "Processo antes da ferramenta", pratica: "Nenhuma ferramenta é recomendada, vendida ou construída antes de mapearmos o processo que ela vai servir. Às vezes a resposta certa é “ainda não”.", recusa: "“Só instala isso pra gente” sem o mapeamento do processo." },
  { valor: "O educador decide", pratica: "Toda solução mantém com a pessoa a decisão pedagógica final. As vedações do CNE são requisito de projeto, não detalhe.", recusa: "Automação que tire do professor a decisão sobre o aluno." },
  { valor: "Só afirmamos o que mostramos", pratica: "Nenhum caso, número ou referência sem evidência em arquivo. Resultado negativo entra no relatório.", recusa: "Prometer resultado de aprendizagem que não conseguimos medir." },
  { valor: "Independência declarada", pratica: "Curadoria sem comissão. Quando uma solução da Nexa está entre as opções, dizemos isso e mostramos as alternativas.", recusa: "Comissão de fornecedor; esconder que a opção recomendada é nossa." },
  { valor: "Medimos o que entregamos", pratica: "Todo serviço termina com evidência do que mudou: reação, aprendizagem da equipe, condições da instituição.", recusa: "Relatório só de presença e satisfação." },
  { valor: "Integridade sem zona cinzenta", pratica: "Preço defensável em auditoria, planilha aberta no setor público, contrato dentro da nossa capacidade.", recusa: "Redigir o termo de referência de um processo que disputamos; qualquer prática cinzenta." },
];

// Método e Processos Internos v1: regras de condução públicas (usadas em /servicos e /sobre).
export const CONDUCAO = [
  { t: "Nada é atribuído a quem falou", d: "O que um professor diz não é atribuído a ele na devolutiva. O que aparece vira padrão do sistema, nunca acusação de pessoa." },
  { t: "Professor fala com uma pessoa só", d: "Duas pessoas da Nexa na sala inibem quem está na sala de aula, e é ali que está a informação que mais importa." },
  { t: "Ao menos uma conversa presencial", d: "Sempre. O resto se adapta ao contexto e à logística da instituição." },
  { t: "Registro em até 48 horas", d: "Registro feito de memória depois de uma semana não serve como evidência." },
  { t: "Todo marco é uma entrega", d: "Nenhum contrato tem um único momento de apresentação no final. Cada marco tem começo e fim declarados." },
];

// Portfólio v3 · Workshops. Todo workshop termina com convite para o Start (D-052, D-069, D-071).
export const WORKSHOPS = {
  redes: [
    { titulo: "Antes da IA, a rotina", publico: "Direção, coordenação e equipe técnica", sub: "A ordem das quatro partes e uma rotina olhada passo a passo, em grupo." },
    { titulo: "Diretrizes do CNE sobre IA: o que a rede precisa ter dentro do prazo", publico: "Secretário(a) e equipe técnica" },
    { titulo: "A IA que já está na sua rede", publico: "Gestores escolares e coordenadores da rede", sub: "Mapeamento ao vivo do uso sem regra." },
    { titulo: "Avaliação e IA: o que o professor pode e não pode delegar", publico: "Coordenadores pedagógicos e professores" },
    { titulo: "O coordenador pedagógico como formador em IA", publico: "Coordenadores da rede" },
  ],
  escolas: [
    { titulo: "Antes da IA, a rotina", publico: "Direção, coordenação e equipe técnica", sub: "A ordem das quatro partes e uma rotina olhada passo a passo, em grupo." },
    { titulo: "Quando a família perguntar sobre IA, o que a escola responde?", publico: "Diretores e mantenedores" },
    { titulo: "Tempo devolvido ao professor: planejamento com IA", publico: "Coordenação e professores" },
    { titulo: "Atendimento e secretaria: onde a IA aproxima e onde afasta a família", publico: "Direção e secretaria" },
    { titulo: "A IA que sua escola já paga e não usa", publico: "Direção e coordenação", sub: "Ferramentas que já vêm no sistema de ensino." },
  ],
  empresas: [
    { titulo: "Formar o professor que vai usar o seu produto", publico: "Editoras, edtechs e plataformas", sub: "O professor aprende o processo pedagógico em que a ferramenta entra, não um tutorial da ferramenta." },
  ],
};

// Método 3 · inventário de fachada: só referenciais com artefato interno podem ser citados.
export const REFERENCIAIS = [
  { nome: "Relação de ajuda", autor: "Edgar Schein", uso: "Start · conversa inicial" },
  { nome: "Contratação compartilhada", autor: "Peter Block", uso: "Start e Core · decisões por escrito" },
  { nome: "Investigação Apreciativa", autor: "Cooperrider e Whitney", uso: "Start e Core · escuta e devolutiva" },
  { nome: "Service Blueprint", autor: "Shostack; Stickdorn e outros", uso: "Core · desenho das rotinas" },
  { nome: "TPACK", autor: "Mishra e Koehler", uso: "Core e Update · escolha da ferramenta" },
  { nome: "Formação eficaz", autor: "Darling-Hammond", uso: "Core e Update · formação da equipe" },
  { nome: "Avaliação de formação", autor: "Thomas Guskey, níveis 1 a 3", uso: "Core e Update · medição" },
];

// Guias de processo v1 (02/12/2026): onde cada referência é base de cada produto. Chave = nome em REFERENCIAIS.
export const METODO_POR_PRODUTO = {
  start: [
    { ref: "Relação de ajuda", como: "Conversa sem solução pronta: a Nexa pergunta, o cliente decide." },
    { ref: "Investigação Apreciativa", como: "Leitura, conversa e devolutiva começam pelo que já funciona." },
    { ref: "Contratação compartilhada", como: "Decisão de seguir com quem decide, registrada por escrito." },
  ],
  core: [
    { ref: "Investigação Apreciativa", como: "Escuta em camadas e rotinas olhadas a partir do que funciona." },
    { ref: "Service Blueprint", como: "Rotina desenhada passo a passo com quem a executa." },
    { ref: "Contratação compartilhada", como: "Prioridades e decisão entre as fases, por escrito." },
    { ref: "TPACK", como: "Ferramenta comparada com a rotina e com quem vai usá-la." },
    { ref: "Formação eficaz", como: "Formação na rotina real, entre pares e com acompanhamento." },
    { ref: "Avaliação de formação", como: "Reação, aprendizagem da equipe e condições da instituição." },
  ],
  update: [
    { ref: "Avaliação de formação", como: "Relatório trimestral com indicadores e o que não melhorou." },
    { ref: "Formação eficaz", como: "Encontros mensais com os multiplicadores." },
    { ref: "TPACK", como: "Ferramenta nova ou alterada passa pela mesma matriz." },
  ],
} as const;
