(function () {
  const WHATSAPP_NUMBER = '5585985221780';
  const EMAIL_ADDRESS = 'jomosine@hotmail.com';
  const THEME_KEY = 'portfolio_theme';
  const LANG_KEY = 'portfolio_lang';

  const translations = {
    'pt-BR': {
      'doc.title': 'Portfólio — José Mota e Silva Neto',
      'nav.skip': 'Pular para o conteúdo principal',
      'nav.aria': 'Navegação principal',
      'nav.menuOpen': 'Abrir menu de navegação',
      'nav.menuClose': 'Fechar menu de navegação',
      'nav.objective': 'Objetivo',
      'nav.experience': 'Experiência',
      'nav.education': 'Formação',
      'nav.skills': 'Skills',
      'nav.projects': 'Projetos',
      'nav.contact': 'Contato',
      'controls.langAria': 'Selecionar idioma',
      'controls.printTitle': 'Salvar ou imprimir em PDF',
      'controls.savePdf': 'Salvar PDF',
      'controls.themeToLight': 'Alternar para tema claro',
      'controls.themeToDark': 'Alternar para tema escuro',
      'controls.backToTop': 'Voltar ao topo',
      'hero.aria': 'Informações pessoais',
      'hero.status': 'Disponível para estágio ou vaga júnior',
      'hero.headline': 'Análise e Desenvolvimento de Sistemas • Full Stack • Análise de Dados',
      'kpi.aria': 'Indicadores em destaque',
      'kpi.l1': 'Registros Analisados',
      'kpi.v1': '22.686',
      'kpi.s1': 'Pesquisa State of Data Brazil',
      'kpi.l2': 'Projetos no GitHub',
      'kpi.s2': 'Dados, Full Stack e Web',
      'kpi.l3': 'Stack Analítica',
      'kpi.s3': 'Manipulação, EDA e visualização',
      'kpi.l4': 'Formação Técnica',
      'kpi.s4': 'Sistemas & Data Science',
      'objective.title': 'Objetivo',
      'objective.body':
        'Estudante de <strong>Análise e Desenvolvimento de Sistemas</strong> e <strong>Desenvolvedor Full Stack</strong>. Busco oportunidade como <strong>Estagiário ou Desenvolvedor Júnior</strong>, com foco em <strong>Desenvolvimento Web e Análise de Dados</strong>, onde possa aplicar lógica, disciplina, capacidade de aprendizado rápido e evolução contínua em ambientes colaborativos.',
      'exp.title': 'Experiência Profissional',
      'exp.tabsAria': 'Categorias de experiência profissional',
      'exp.tabCurrent': 'Experiência Atual',
      'exp.tabPrevious': 'Experiências Anteriores (3)',
      'exp.role1': 'Suporte de TI e Desenvolvimento',
      'exp.badge1': 'Atual • TI & IA',
      'exp.role1.b1':
        'Contribuí para o desenvolvimento de uma ferramenta de gestão interna do zero e sob medida para atender às necessidades específicas da equipe, otimizando os fluxos de trabalho e o acompanhamento de demandas.',
      'exp.role1.b2':
        'Faço o onboarding e o treinamento de novos clientes e funcionários na plataforma de CRM exclusiva do escritório, garantindo a rápida adoção e o uso eficiente do sistema.',
      'exp.role1.b3':
        'Conduzo reuniões de alinhamento com as áreas de negócio para mapear necessidades e ajustar os prompts dos agentes de atendimento de Inteligência Artificial.',
      'exp.role2': 'Motorista por Aplicativos',
      'exp.role2.b1':
        'Resolução de problemas em tempo real e atendimento direto ao cliente com comunicação clara.',
      'exp.role2.b2':
        'Elevada disciplina, responsabilidade, gestão de tempo, trabalho sob pressão e foco em metas.',
      'exp.role3': 'Comitê Organizador (Nacional)',
      'exp.role3.b1':
        'Atuação nos setores Operacional e Transportes, organizando processos e logística.',
      'exp.role3.b2':
        'Trabalho em equipe multidisciplinar e cumprimento rigoroso de prazos organizacionais.',
      'exp.role4': 'Estágio - Matemática e Física',
      'exp.role4.b1':
        'Apoio ao ensino e resolução de exercícios, desenvolvendo didática e lógica explicativa.',
      'edu.title': 'Formação Acadêmica e Cursos em Tecnologia',
      'edu.p1': 'Ago/2026 – Em andamento',
      'edu.c1': 'Análise e Desenvolvimento de Sistemas',
      'edu.p2': 'Fev/2025 – Jun/2026',
      'edu.c2': 'Programação Full Stack',
      'edu.p3': 'Ago/2025 – Em curso',
      'edu.p4': 'Curso trancado',
      'edu.c4': 'Matemática',
      'edu.note4': 'Forte base em raciocínio lógico e resolução de problemas.',
      'skills.title': 'Conhecimentos Técnicos',
      'skills.g1': 'Análise de Dados & Banco de Dados',
      'skills.g2': 'Desenvolvimento Web & Full Stack',
      'skills.g3': 'Fundamentos & Ferramentas',
      'skills.s1': 'Algoritmos',
      'skills.s2': 'Lógica de Programação',
      'skills.s7': 'Git e GitHub',
      'proj.title': 'Projetos Práticos',
      'proj.filtersAria': 'Filtrar projetos por área',
      'proj.viewAria': 'Alternar visualização de projetos',
      'proj.viewGallery': 'Galeria',
      'proj.viewGrid': 'Grade',
      'proj.galleryAria': 'Galeria interativa de projetos em acordeão',
      'proj.galleryHint': 'Passe o cursor ou use as setas para expandir • Clique no projeto aberto para ver detalhes',
      'proj.fAll': 'Todos (7)',
      'proj.fData': 'Dados',
      'proj.fFullstack': 'Full Stack',
      'proj.fWeb': 'Web / Apps',
      'proj.t1': 'Aplicação',
      'proj.n1': 'Calculadora FIES',
      'proj.d1': 'Aplicação prática para simulação e cálculo de financiamento estudantil (FIES).',
      'proj.t2': 'Aplicação',
      'proj.n2': 'Calculadora IMC',
      'proj.d2': 'Aplicação prática para cálculo de Índice de Massa Corporal.',
      'proj.n3': 'Rota Fácil',
      'proj.d3': 'Sistema full stack de roteirização e otimização de entregas com OpenStreetMap, OSRM, ViaCEP e SQLite.',
      'proj.t4': 'Portfólio',
      'proj.n4': 'Meu Portfólio',
      'proj.d4': 'Repositório deste portfólio web pessoal com HTML5, CSS3 e JavaScript.',
      'proj.t5': 'Aplicação',
      'proj.n5': 'Signos',
      'proj.d5': 'Aplicação interativa para consultar o signo solar pela data de nascimento, com constelações em SVG e Canvas cósmico.',
      'proj.t6': 'Dados',
      'proj.n6': 'Raio-X do Mercado de Dados',
      'proj.d6': 'Análise exploratória de 22.686 respostas da pesquisa State of Data Brazil (2019–2025/26) em Python.',
      'proj.t7': 'Dados',
      'proj.n7': 'CineData — Filmes & Séries',
      'proj.d7': 'Pipeline ETL, análise exploratória (1980–2026) e dashboard interativo em Python, Streamlit e Plotly.',
      'proj.cta': 'Ver no GitHub',
      'proj.preview': 'Ver detalhes',
      'proj.details': 'Ver detalhes',
      'proj.openFies': 'Ver detalhes de Calculadora FIES',
      'proj.openImc': 'Ver detalhes de Calculadora IMC',
      'proj.openRotaFacil': 'Ver detalhes de Rota Fácil',
      'proj.openPortfolio': 'Ver detalhes de Meu Portfólio',
      'proj.openSignos': 'Ver detalhes de Signos',
      'proj.openRaiox': 'Ver detalhes de Raio-X do Mercado de Dados',
      'proj.openFilmes': 'Ver detalhes de Filmes e Séries (CineData)',
      'modal.closeAria': 'Fechar detalhes do projeto',
      'modal.featuresTitle': 'Principais funcionalidades',
      'modal.stackTitle': 'Tecnologias utilizadas',
      'modal.repoCta': 'Ver código no GitHub',
      'modal.closeBtn': 'Fechar',
      'contact.title': 'Contato',
      'contact.subtitle': 'Vamos conversar?',
      'contact.desc':
        'Estou aberto a oportunidades de estágio, vagas júnior e projetos em Desenvolvimento Web e Análise de Dados. Envie uma mensagem pelo formulário ou fale comigo diretamente pelo WhatsApp.',
      'contact.whatsappDirect': 'Conversar no WhatsApp',
      'contact.copyEmail': 'Copiar e-mail',
      'contact.copiedEmail': 'E-mail copiado!',
      'contact.nameLabel': 'Nome',
      'contact.namePlaceholder': 'Seu nome',
      'contact.emailLabel': 'E-mail',
      'contact.emailPlaceholder': 'seu@email.com',
      'contact.subjectLabel': 'Assunto',
      'contact.subjectPlaceholder': 'Ex.: Oportunidade de estágio / vaga júnior',
      'contact.messageLabel': 'Mensagem',
      'contact.messagePlaceholder': 'Escreva sua mensagem...',
      'contact.sendWhatsapp': 'Enviar via WhatsApp',
      'contact.sendEmail': 'Enviar por E-mail',
      'contact.errRequired': 'Preencha todos os campos antes de enviar.',
      'contact.errEmail': 'Informe um endereço de e-mail válido.',
      'contact.okWhatsapp': 'Abrindo o WhatsApp com sua mensagem preenchida...',
      'contact.okEmail': 'Abrindo seu aplicativo de e-mail com a mensagem preenchida...',
      'contact.defaultGreeting': 'Olá, José Mota! Vi seu portfólio e gostaria de conversar.',
      'soft.s1': 'Raciocínio lógico',
      'soft.s2': 'Comunicação objetiva',
      'soft.s3': 'Aprendizado contínuo',
      'soft.s4': 'Adaptabilidade',
      'soft.s5': 'Organização',
      'soft.s6': 'Ética profissional',
      'soft.s7': 'Confiabilidade',
      'soft.s8': 'Resiliência',
      'info.title': 'Informações Adicionais',
      'info.i1': 'Disponibilidade para estágio ou vaga júnior.',
      'info.i2': 'Interesse em desenvolvimento web e análise de dados.',
      'info.i3': 'Em constante atualização na área de tecnologia.'
    },
    en: {
      'doc.title': 'Portfolio — José Mota e Silva Neto',
      'nav.skip': 'Skip to main content',
      'nav.aria': 'Primary navigation',
      'nav.menuOpen': 'Open navigation menu',
      'nav.menuClose': 'Close navigation menu',
      'nav.objective': 'Objective',
      'nav.experience': 'Experience',
      'nav.education': 'Education',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.contact': 'Contact',
      'controls.langAria': 'Select language',
      'controls.printTitle': 'Save or print as PDF',
      'controls.savePdf': 'Save PDF',
      'controls.themeToLight': 'Switch to light theme',
      'controls.themeToDark': 'Switch to dark theme',
      'controls.backToTop': 'Back to top',
      'hero.aria': 'Personal information',
      'hero.status': 'Open to Internship or Junior Roles',
      'hero.headline': 'Systems Analysis & Development • Full Stack • Data Analysis',
      'kpi.aria': 'Highlighted metrics',
      'kpi.l1': 'Records Analyzed',
      'kpi.v1': '22,686',
      'kpi.s1': 'State of Data Brazil survey',
      'kpi.l2': 'GitHub Projects',
      'kpi.s2': 'Data, Full Stack & Web',
      'kpi.l3': 'Analytics Stack',
      'kpi.s3': 'Wrangling, EDA & visualization',
      'kpi.l4': 'Academic Track',
      'kpi.s4': 'Systems & Data Science',
      'objective.title': 'Objective',
      'objective.body':
        '<strong>Systems Analysis and Development</strong> student and <strong>Full Stack Developer</strong>. Seeking an <strong>Internship or Junior Developer</strong> opportunity focused on <strong>Web Development and Data Analysis</strong>, where I can apply logic, discipline, fast learning, and continuous growth in collaborative environments.',
      'exp.title': 'Professional Experience',
      'exp.tabsAria': 'Professional experience categories',
      'exp.tabCurrent': 'Current Experience',
      'exp.tabPrevious': 'Previous Experience (3)',
      'exp.role1': 'IT Support & Development',
      'exp.badge1': 'Current • IT & AI',
      'exp.role1.b1':
        'Contributed to building a custom internal management tool from scratch tailored to the team’s needs, optimizing workflows and demand tracking.',
      'exp.role1.b2':
        'Lead onboarding and training for new clients and employees on the firm’s proprietary CRM platform, ensuring fast adoption and efficient system usage.',
      'exp.role1.b3':
        'Conduct alignment meetings with business areas to map requirements and fine-tune prompts for AI customer-service agents.',
      'exp.role2': 'Rideshare Driver',
      'exp.role2.b1':
        'Real-time problem solving and direct customer service with clear communication.',
      'exp.role2.b2':
        'Strong discipline, accountability, time management, working under pressure, and goal orientation.',
      'exp.role3': 'Organizing Committee (National)',
      'exp.role3.b1':
        'Worked in the Operations and Transportation departments, organizing processes and logistics.',
      'exp.role3.b2':
        'Cross-functional teamwork and strict adherence to organizational deadlines.',
      'exp.role4': 'Intern - Mathematics & Physics',
      'exp.role4.b1':
        'Teaching support and exercise solving, developing instructional skills and clear logical explanations.',
      'edu.title': 'Education & Tech Courses',
      'edu.p1': 'Aug/2026 – In progress',
      'edu.c1': 'Systems Analysis and Development',
      'edu.p2': 'Feb/2025 – Jun/2026',
      'edu.c2': 'Full Stack Programming',
      'edu.p3': 'Aug/2025 – Ongoing',
      'edu.p4': 'On hold',
      'edu.c4': 'Mathematics',
      'edu.note4': 'Strong foundation in logical reasoning and problem solving.',
      'skills.title': 'Technical Skills',
      'skills.g1': 'Data Analysis & Databases',
      'skills.g2': 'Web & Full Stack Development',
      'skills.g3': 'Foundations & Tools',
      'skills.s1': 'Algorithms',
      'skills.s2': 'Programming Logic',
      'skills.s7': 'Git & GitHub',
      'proj.title': 'Practical Projects',
      'proj.filtersAria': 'Filter projects by category',
      'proj.viewAria': 'Switch projects layout view',
      'proj.viewGallery': 'Gallery',
      'proj.viewGrid': 'Grid',
      'proj.galleryAria': 'Interactive project accordion gallery',
      'proj.galleryHint': 'Hover or use arrow keys to expand • Click the open project for details',
      'proj.fAll': 'All (7)',
      'proj.fData': 'Data',
      'proj.fFullstack': 'Full Stack',
      'proj.fWeb': 'Web / Apps',
      'proj.t1': 'App',
      'proj.n1': 'FIES Calculator',
      'proj.d1': 'Practical application for student loan (FIES) simulation and calculation.',
      'proj.t2': 'App',
      'proj.n2': 'BMI Calculator',
      'proj.d2': 'Practical application for calculating Body Mass Index.',
      'proj.n3': 'Rota Fácil',
      'proj.d3': 'Full stack delivery routing and optimization system with OpenStreetMap, OSRM, ViaCEP, and SQLite.',
      'proj.t4': 'Portfolio',
      'proj.n4': 'My Portfolio',
      'proj.d4': 'Repository for this personal web portfolio built with HTML5, CSS3, and JavaScript.',
      'proj.t5': 'App',
      'proj.n5': 'Zodiac Signs',
      'proj.d5': 'Interactive app to determine your sun sign by birth date, featuring SVG constellations and a cosmic Canvas.',
      'proj.t6': 'Data',
      'proj.n6': 'Brazil Data Market X-Ray',
      'proj.d6': 'Exploratory analysis of 22,686 responses from the State of Data Brazil survey (2019–2025/26) in Python.',
      'proj.t7': 'Data',
      'proj.n7': 'CineData — Movies & Series',
      'proj.d7': 'ETL pipeline, exploratory analysis (1980–2026), and interactive dashboard in Python, Streamlit, and Plotly.',
      'proj.cta': 'View on GitHub',
      'proj.preview': 'View details',
      'proj.details': 'View details',
      'proj.openFies': 'View details for FIES Calculator',
      'proj.openImc': 'View details for BMI Calculator',
      'proj.openRotaFacil': 'View details for Rota Fácil',
      'proj.openPortfolio': 'View details for My Portfolio',
      'proj.openSignos': 'View details for Zodiac Signs',
      'proj.openRaiox': 'View details for Brazil Data Market X-Ray',
      'proj.openFilmes': 'View details for Movies & Series (CineData)',
      'modal.closeAria': 'Close project details',
      'modal.featuresTitle': 'Key features',
      'modal.stackTitle': 'Technologies used',
      'modal.repoCta': 'View code on GitHub',
      'modal.closeBtn': 'Close',
      'contact.title': 'Contact',
      'contact.subtitle': "Let's talk?",
      'contact.desc':
        'I am open to internship opportunities, junior roles, and projects in Web Development and Data Analysis. Send a message using the form or reach out directly on WhatsApp.',
      'contact.whatsappDirect': 'Chat on WhatsApp',
      'contact.copyEmail': 'Copy email',
      'contact.copiedEmail': 'Email copied!',
      'contact.nameLabel': 'Name',
      'contact.namePlaceholder': 'Your name',
      'contact.emailLabel': 'Email',
      'contact.emailPlaceholder': 'you@email.com',
      'contact.subjectLabel': 'Subject',
      'contact.subjectPlaceholder': 'e.g., Internship / Junior Developer opportunity',
      'contact.messageLabel': 'Message',
      'contact.messagePlaceholder': 'Write your message...',
      'contact.sendWhatsapp': 'Send via WhatsApp',
      'contact.sendEmail': 'Send via Email',
      'contact.errRequired': 'Please fill in all fields before sending.',
      'contact.errEmail': 'Please enter a valid email address.',
      'contact.okWhatsapp': 'Opening WhatsApp with your pre-filled message...',
      'contact.okEmail': 'Opening your email app with your pre-filled message...',
      'contact.defaultGreeting': 'Hello José Mota! I saw your portfolio and would like to connect.',
      'soft.s1': 'Logical thinking',
      'soft.s2': 'Objective communication',
      'soft.s3': 'Continuous learning',
      'soft.s4': 'Adaptability',
      'soft.s5': 'Organization',
      'soft.s6': 'Professional ethics',
      'soft.s7': 'Reliability',
      'soft.s8': 'Resilience',
      'info.title': 'Additional Information',
      'info.i1': 'Available for internship or junior roles.',
      'info.i2': 'Interested in web development and data analysis.',
      'info.i3': 'Continuously updating skills in technology.'
    }
  };

  const projectDetails = {
    fies: {
      image: 'assets/projects/calculadora-fies.png',
      repo: 'https://github.com/jomosine/Calculadora-FIES',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'SVG', 'localStorage'],
      'pt-BR': {
        tag: 'Aplicação',
        title: 'Calculadora Inteligente FIES',
        alt: 'Prévia da aplicação Calculadora FIES',
        summary:
          'Aplicação web single-file para simulação preliminar de revisão contratual do FIES, enquadramento no Desenrola FIES, apuração de Seguro Prestamista e análise pela Lei do Superendividamento (Lei nº 14.181/2021).',
        features: [
          'Cálculo comparativo entre Tabela Price e Juros Simples (Método Gauss) com memória mês a mês.',
          'Módulos dedicados para Seguro Prestamista (art. 39 e 42 do CDC) e Superendividamento.',
          'Painel com gráficos comparativos em SVG, alternância Dark/Light e casos salvos no navegador.',
          'Exportação de parecer técnico em PDF/impressão, planilha .csv e resumo para WhatsApp.'
        ]
      },
      en: {
        tag: 'Application',
        title: 'Smart FIES Calculator',
        alt: 'Preview of the FIES Calculator application',
        summary:
          'Single-file web application for preliminary FIES student-loan contract review simulation, Desenrola FIES eligibility, credit insurance refund calculation, and Over-indebtedness Law analysis.',
        features: [
          'Comparative calculation between Price Table and Simple Interest (Gauss Method) with month-by-month breakdown.',
          'Dedicated modules for Credit Life Insurance refunds and income commitment analysis.',
          'Dashboard with comparative SVG charts, Dark/Light mode toggle, and browser-saved cases.',
          'Exports technical reports to PDF/print, .csv spreadsheets, and WhatsApp-ready summaries.'
        ]
      }
    },
    imc: {
      image: 'assets/projects/calculadora-imc.png',
      repo: 'https://github.com/jomosine/CalculadoraIMC',
      stack: ['HTML5', 'Tailwind CSS', 'JavaScript ES Modules', 'Python'],
      'pt-BR': {
        tag: 'Aplicação',
        title: 'Calculadora IMC',
        alt: 'Prévia da aplicação Calculadora IMC',
        summary:
          'Aplicação web modular desenvolvida com HTML5, Tailwind CSS e módulos JavaScript (com estrutura de serviço em Python), voltada ao cálculo rápido do Índice de Massa Corporal e classificação segundo a OMS.',
        features: [
          'Aceita altura informada em metros ou centímetros com validação de formulário.',
          'Exibe a classificação do IMC (de Abaixo do peso até Obesidade Grau III) e descrição de risco.',
          'Tabela de referência interativa integrada diretamente abaixo do resultado.',
          'Arquitetura modular separando configuração, serviço de cálculo e interface.'
        ]
      },
      en: {
        tag: 'Application',
        title: 'BMI Calculator',
        alt: 'Preview of the BMI Calculator application',
        summary:
          'Modular web application built with HTML5, Tailwind CSS, and JavaScript ES Modules (alongside a Python service structure) for Body Mass Index calculation and WHO risk classification.',
        features: [
          'Accepts height input in meters or centimeters with input validation.',
          'Displays BMI classification (Underweight through Obesity Class III) and health risk notes.',
          'Integrated WHO reference table right below the calculation results.',
          'Clean modular architecture separating configuration, calculation service, and UI.'
        ]
      }
    },
    rotafacil: {
      image: 'assets/projects/rota-facil.png',
      repo: 'https://github.com/jomosine/rota-facil',
      stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Leaflet', 'Node.js', 'Express', 'SQLite', 'OSRM'],
      'pt-BR': {
        tag: 'Full Stack',
        title: 'Mota Neto Sistemas Inteligentes — Rota Fácil',
        alt: 'Prévia da aplicação Rota Fácil',
        summary:
          'Aplicação web full stack para cadastro de clientes e depósitos, importação de planilhas, gestão de motoristas e traçado/otimização automática de rotas de entrega com OpenStreetMap, OSRM, Nominatim e ViaCEP.',
        features: [
          'Cadastro de endereços com busca automática por CEP (ViaCEP), geocodificação (Nominatim) e ajuste manual do pino no mapa Leaflet.',
          'Importação em lote de planilhas .csv, .xlsx e .xls com pré-visualização antes de salvar.',
          'Otimização da sequência de entregas (Nearest Neighbor + 2-Opt sobre matriz OSRM) e divisão geográfica entre motoristas.',
          'Links diretos para Google Maps, Waze e WhatsApp, além de controle de status das paradas e persistência em SQLite.'
        ]
      },
      en: {
        tag: 'Full Stack',
        title: 'Mota Neto Sistemas Inteligentes — Rota Fácil',
        alt: 'Preview of the Rota Fácil application',
        summary:
          'Full stack web application for customer and depot management, spreadsheet import, driver assignment, and automatic delivery route optimization using OpenStreetMap, OSRM, Nominatim, and ViaCEP.',
        features: [
          'Address registration with postal code lookup (ViaCEP), geocoding (Nominatim), and manual Leaflet map pin adjustment.',
          'Batch import for .csv, .xlsx, and .xls spreadsheets with preview before saving.',
          'Route sequence optimization (Nearest Neighbor + 2-Opt over OSRM time matrices) and geographic split across drivers.',
          'Direct links for Google Maps, Waze, and WhatsApp plus stop status tracking persisted in SQLite.'
        ]
      }
    },
    portfolio: {
      image: 'assets/projects/meu-portifolio.png',
      repo: 'https://github.com/jomosine/Meu_Portifolio',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'localStorage', 'Print CSS'],
      'pt-BR': {
        tag: 'Portfólio',
        title: 'Meu Portfólio',
        alt: 'Prévia do projeto Meu Portfólio',
        summary:
          'Portfólio web pessoal e currículo interativo em estilo dark-tech esmeralda, desenvolvido sem frameworks pesados para garantir carregamento rápido, acessibilidade e facilidade de manutenção.',
        features: [
          'Alternância de tema Dark/Light e tradução completa PT-BR / EN salvas no navegador.',
          'Seção de Experiência Profissional organizada em abas acessíveis.',
          'Seção de Contato com validação de formulário e envio direto via WhatsApp ou E-mail.',
          'Regras dedicadas em @media print para gerar versão limpa em PDF.'
        ]
      },
      en: {
        tag: 'Portfolio',
        title: 'My Portfolio',
        alt: 'Preview of the My Portfolio project',
        summary:
          'Personal web portfolio and interactive resume in a dark-tech emerald aesthetic, built with vanilla HTML5, CSS3, and JavaScript for fast loading, accessibility, and maintainability.',
        features: [
          'Dark/Light theme switcher and full PT-BR / EN translation persisted in localStorage.',
          'Professional Experience section organized into accessible tabs.',
          'Contact section with form validation and direct WhatsApp or Email dispatch.',
          'Dedicated @media print stylesheet for clean PDF export.'
        ]
      }
    },
    signos: {
      image: 'assets/projects/signos.png',
      repo: 'https://github.com/jomosine/signos',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Canvas API', 'SVG', 'Node.js Tests'],
      'pt-BR': {
        tag: 'Aplicação',
        title: 'Signos — Mota Neto Sistemas Inteligentes',
        alt: 'Prévia da aplicação Signos',
        summary:
          'Aplicação web interativa para determinar o signo solar a partir da data de nascimento, com tema visual dinâmico por elemento, constelações em SVG, campo estelar em Canvas e testes unitários em Node.js.',
        features: [
          'Consulta por data de nascimento com elemento, planeta regente, modalidade, afinidades e traços marcantes.',
          'Tema dinâmico que adapta automaticamente a paleta para Fogo, Terra, Ar ou Água.',
          'Fundo cósmico em Canvas com parallax, anéis orbitais animados e constelação em SVG do signo selecionado.',
          'Resumo de idade e contagem para o próximo aniversário, aviso de cúspide, explorador dos 12 signos e testes unitários.'
        ]
      },
      en: {
        tag: 'Application',
        title: 'Zodiac Signs — Mota Neto Sistemas Inteligentes',
        alt: 'Preview of the Zodiac Signs application',
        summary:
          'Interactive web application that determines your sun sign from your birth date, featuring element-driven dynamic themes, SVG constellations, a Canvas starfield, and Node.js unit tests.',
        features: [
          'Birth date lookup displaying element, ruling planet, modality, affinities, and key traits.',
          'Dynamic color theme adapting automatically to Fire, Earth, Air, or Water elements.',
          'Parallax Canvas starfield, animated orbital rings, and custom SVG constellation for the selected sign.',
          'Age and next-birthday countdown summary, cusp transition notice, 12-sign explorer, and unit tests.'
        ]
      }
    },
    raiox: {
      image: 'assets/projects/raio-x-dados.png',
      repo: 'https://github.com/jomosine/raio-x-mercado-dados-brasil',
      stack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Jupyter Notebook'],
      'pt-BR': {
        tag: 'Análise de Dados',
        title: 'Raio-X do Mercado de Dados no Brasil',
        alt: 'Prévia da análise Raio-X do Mercado de Dados no Brasil',
        summary:
          'Análise exploratória de dados sobre o mercado de trabalho de dados e IA no Brasil, construída em Python a partir de 22.686 respostas harmonizadas da pesquisa oficial State of Data Brazil (6 edições, de 2019 a 2025/26).',
        metrics: [
          { value: '22.686', label: 'Respostas harmonizadas', sub: 'Base State of Data' },
          { value: '20.409', label: 'Profissionais ativos', sub: 'Com salário informado' },
          { value: '6 edições', label: 'Série histórica', sub: '2019 a 2025/26' },
          { value: '6 gráficos', label: 'Alta resolução', sub: 'Visualizações 300 dpi' }
        ],
        features: [
          'Auditoria, limpeza e engenharia de variáveis em Jupyter Notebook (separação raw vs. processed e tratamento de faixas salariais abertas).',
          'Mapeamento de cargos, senioridade e distribuição regional entre 20.409 profissionais ativos com salário informado.',
          'Análise de evolução salarial histórica, modelos de trabalho (remoto, híbrido e presencial) vs. preferência ideal.',
          'Estudo da adoção de IA Generativa por senioridade e geração de 6 visualizações em alta resolução (300 dpi).'
        ]
      },
      en: {
        tag: 'Data Analysis',
        title: 'Brazil Data Market X-Ray',
        alt: 'Preview of the Brazil Data Market X-Ray analysis',
        summary:
          'Exploratory data analysis on Brazil’s data and AI job market, built in Python from 22,686 harmonized responses of the official State of Data Brazil survey (6 editions, from 2019 to 2025/26).',
        metrics: [
          { value: '22,686', label: 'Harmonized responses', sub: 'State of Data dataset' },
          { value: '20,409', label: 'Active professionals', sub: 'With reported salary' },
          { value: '6 editions', label: 'Time series', sub: '2019 to 2025/26' },
          { value: '6 charts', label: 'High resolution', sub: '300 dpi exports' }
        ],
        features: [
          'Data auditing, cleaning, and feature engineering in Jupyter Notebook (raw vs. processed split and open-ended salary bracket handling).',
          'Breakdown of roles, seniority levels, and regional distribution across 20,409 active professionals with reported salaries.',
          'Historical salary progression analysis and current work models (remote, hybrid, on-site) vs. ideal preference.',
          'Generative AI adoption study across seniority levels and 6 high-resolution (300 dpi) visualizations.'
        ]
      }
    },
    filmes: {
      image: 'assets/projects/filmes-series.png',
      repo: 'https://github.com/jomosine/filmes_series',
      stack: ['Python', 'Pandas', 'Plotly', 'Streamlit', 'Parquet / PyArrow', 'Jupyter', 'Pytest'],
      'pt-BR': {
        tag: 'Análise de Dados',
        title: 'CineData — Análise de Filmes e Séries',
        alt: 'Prévia do projeto CineData — Análise de Filmes e Séries',
        summary:
          'Projeto ponta a ponta de análise de dados sobre filmes e séries (1980–2026), com geração de dataset sintético realista, pipeline de limpeza e enriquecimento ETL (CSV e Parquet), notebooks de EDA e dashboard interativo em Streamlit + Plotly.',
        metrics: [
          { value: '1.800', label: 'Títulos analisados', sub: 'Filmes e Séries (1980–2026)' },
          { value: '13', label: 'Gêneros catalogados', sub: 'Cinema, TV & 6 Streamings' },
          { value: '2 notebooks', label: 'Análise exploratória', sub: 'Temporal, Notas & ROI' },
          { value: 'ETL + App', label: 'Pipeline & Dashboard', sub: 'Parquet, Streamlit & Pytest' }
        ],
        features: [
          'Pipeline ETL completo (src/generate_data.py e src/etl.py) com limpeza, padronização, métricas derivadas e exportação em CSV e Parquet.',
          'Dois Jupyter Notebooks de EDA cobrindo evolução temporal na era do streaming, duração, gêneros, notas, orçamento, receita e ROI.',
          'Dashboard interativo CineData em Streamlit + Plotly com filtros dinâmicos, visão rápida em pílulas, comparador lado a lado e análise financeira.',
          'Módulo analítico reutilizável (src/analytics.py) validado por testes automatizados em Pytest (tests/test_pipeline.py).'
        ]
      },
      en: {
        tag: 'Data Analysis',
        title: 'CineData — Movies & Series Analysis',
        alt: 'Preview of the CineData — Movies & Series Analysis project',
        summary:
          'End-to-end data analysis project on movies and TV series (1980–2026), featuring realistic synthetic dataset generation, ETL cleaning and enrichment pipeline (CSV & Parquet), EDA notebooks, and an interactive Streamlit + Plotly dashboard.',
        metrics: [
          { value: '1,800', label: 'Titles analyzed', sub: 'Movies & Series (1980–2026)' },
          { value: '13', label: 'Cataloged genres', sub: 'Cinema, TV & 6 Streamings' },
          { value: '2 notebooks', label: 'Exploratory analysis', sub: 'Trends, Ratings & ROI' },
          { value: 'ETL + App', label: 'Pipeline & Dashboard', sub: 'Parquet, Streamlit & Pytest' }
        ],
        features: [
          'Full ETL pipeline (src/generate_data.py & src/etl.py) handling data cleaning, standardization, derived metrics, and CSV/Parquet export.',
          'Two EDA Jupyter Notebooks exploring streaming-era trends, runtime, genres, ratings, budget, revenue, and ROI.',
          'Interactive CineData Streamlit + Plotly dashboard with sidebar filters, quick preset pills, side-by-side comparison, and financial ROI charts.',
          'Reusable analytics module (src/analytics.py) covered by automated Pytest unit tests (tests/test_pipeline.py).'
        ]
      }
    }
  };

  let currentLang = document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'pt-BR';
  let currentTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

  const themeToggleBtn = document.getElementById('theme-toggle');
  const langButtons = document.querySelectorAll('.lang-btn');
  const printBtn = document.getElementById('print-btn');
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const navLinksList = document.getElementById('nav-links');
  const navLinkItems = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const scrollProgress = document.getElementById('scroll-progress');
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  const scrollProgressReadout = document.getElementById('scroll-progress-readout');
  const backToTopBtn = document.getElementById('back-to-top');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');
  const projectModal = document.getElementById('project-modal');
  const modalImage = document.getElementById('modal-image');
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalMetrics = document.getElementById('modal-metrics');
  const modalFeatures = document.getElementById('modal-features');
  const modalStack = document.getElementById('modal-stack');
  const modalRepoLink = document.getElementById('modal-repo-link');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalCloseFooterBtn = document.getElementById('modal-close-footer');
  let activeProjectId = null;
  let lastFocusedTrigger = null;
  let copyEmailTimer = null;
  let activeExpTabBeforePrint = null;

  function setMobileMenuOpen(isOpen) {
    if (!mobileMenuToggle || !navLinksList) return;
    navLinksList.classList.toggle('is-open', isOpen);
    mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileMenuToggle.setAttribute('aria-label', isOpen ? t('nav.menuClose') : t('nav.menuOpen'));
  }

  function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || translations['pt-BR'][key] || key;
  }

  function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    try {
      localStorage.setItem(THEME_KEY, currentTheme);
    } catch (e) {}

    if (themeToggleBtn) {
      const isLight = currentTheme === 'light';
      themeToggleBtn.setAttribute('aria-pressed', String(isLight));
      const label = isLight ? t('controls.themeToDark') : t('controls.themeToLight');
      themeToggleBtn.setAttribute('aria-label', label);
      themeToggleBtn.setAttribute('title', label);
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', currentTheme === 'light' ? '#f3f7f5' : '#070c0a');
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'pt-BR';
    document.documentElement.setAttribute('lang', currentLang);
    document.title = t('doc.title');
    try {
      localStorage.setItem(LANG_KEY, currentLang);
    } catch (e) {}

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      el.setAttribute('title', t(el.dataset.i18nTitle));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      el.setAttribute('aria-label', t(el.dataset.i18nAria));
    });

    const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t('contact.defaultGreeting'))}`;
    document.querySelectorAll('.js-whatsapp-link').forEach((link) => {
      link.setAttribute('href', whatsappHref);
    });

    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (formFeedback) {
      formFeedback.textContent = '';
      formFeedback.className = 'form-feedback';
    }

    applyTheme(currentTheme);
    if (projectsGallery) {
      projectsGallery.setAriaLabel(t('proj.galleryAria'));
      syncProjectsGallery(false);
    }
    if (mobileMenuToggle) {
      const isMenuOpen = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      mobileMenuToggle.setAttribute('aria-label', isMenuOpen ? t('nav.menuClose') : t('nav.menuOpen'));
    }
    if (activeProjectId && projectModal && !projectModal.hidden) {
      renderProjectModal(activeProjectId);
    }
  }

  if (mobileMenuToggle && navLinksList) {
    mobileMenuToggle.addEventListener('click', () => {
      const isOpen = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!isOpen);
    });

    navLinkItems.forEach((link) => {
      link.addEventListener('click', () => setMobileMenuOpen(false));
    });

    document.addEventListener('click', (event) => {
      if (
        mobileMenuToggle.getAttribute('aria-expanded') === 'true' &&
        !navLinksList.contains(event.target) &&
        !mobileMenuToggle.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) {
        setMobileMenuOpen(false);
      }
    }, { passive: true });
  }

  function initScrollIndicators() {
    const trackedSections = navLinkItems
      .map((link) => {
        const id = link.getAttribute('href').slice(1);
        const section = document.getElementById(id);
        if (!section) return null;
        const tagEl = section.querySelector('.section-tag');
        const code = tagEl ? tagEl.textContent.trim() : '//';
        return { id, link, section, code };
      })
      .filter(Boolean);

    let scrollRafId = 0;

    const updateScrollUI = () => {
      scrollRafId = 0;
      const scrollY = window.scrollY || window.pageYOffset;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
      const pctFloat = progress * 100;
      const pctInt = Math.round(pctFloat);

      if (scrollProgressBar) {
        scrollProgressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      if (scrollProgress) {
        scrollProgress.style.setProperty('--scroll-pct', `${pctFloat.toFixed(2)}%`);
        scrollProgress.classList.toggle('is-active', scrollY > 12);
      }

      if (backToTopBtn) {
        backToTopBtn.hidden = scrollY < 420;
      }

      let currentCode = '// 00';
      if (trackedSections.length > 0) {
        const offset = 120;
        let currentId = null;

        for (let i = 0; i < trackedSections.length; i += 1) {
          const rect = trackedSections[i].section.getBoundingClientRect();
          if (rect.top <= offset) {
            currentId = trackedSections[i].id;
            currentCode = trackedSections[i].code;
          }
        }

        if (maxScroll > 0 && scrollY >= maxScroll - 24) {
          const lastSection = trackedSections[trackedSections.length - 1];
          currentId = lastSection.id;
          currentCode = lastSection.code;
        }

        trackedSections.forEach(({ id, link }) => {
          const isCurrent = id === currentId;
          link.classList.toggle('is-active', isCurrent);
          if (isCurrent) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      }

      if (scrollProgressReadout) {
        scrollProgressReadout.textContent = `${currentCode} · ${pctInt}%`;
      }
    };

    const onScroll = () => {
      if (!scrollRafId) {
        scrollRafId = window.requestAnimationFrame(updateScrollUI);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateScrollUI();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.lang !== currentLang) {
        applyLanguage(btn.dataset.lang);
      }
    });
  });

  const expTabs = Array.from(document.querySelectorAll('.exp-tab'));
  const expPanels = Array.from(document.querySelectorAll('.exp-tabpanel'));

  function activateExpTab(tab) {
    const targetId = tab.getAttribute('aria-controls');
    expTabs.forEach((btn) => {
      const isSelected = btn === tab;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });
    expPanels.forEach((panel) => {
      panel.hidden = panel.id !== targetId;
    });
  }

  expTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateExpTab(tab));
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        const nextIndex = event.key === 'ArrowRight'
          ? (index + 1) % expTabs.length
          : (index - 1 + expTabs.length) % expTabs.length;
        expTabs[nextIndex].focus();
        activateExpTab(expTabs[nextIndex]);
      }
    });
  });

  const projectFilterBtns = Array.from(document.querySelectorAll('.project-filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const projectViewBtns = Array.from(document.querySelectorAll('.projects-view-btn'));
  const projectsGalleryWrap = document.getElementById('projects-gallery-wrap');
  const projectsGalleryMount = document.getElementById('projects-accordion-gallery');
  const projectsGrid = document.getElementById('projects-grid');

  const galleryOrder = [
    { id: 'raiox', category: 'dados', descKey: 'proj.d6' },
    { id: 'filmes', category: 'dados', descKey: 'proj.d7' },
    { id: 'rotafacil', category: 'fullstack', descKey: 'proj.d3' },
    { id: 'fies', category: 'web', descKey: 'proj.d1' },
    { id: 'imc', category: 'web', descKey: 'proj.d2' },
    { id: 'portfolio', category: 'web', descKey: 'proj.d4' },
    { id: 'signos', category: 'web', descKey: 'proj.d5' }
  ];

  let activeProjectFilter = 'all';
  let activeProjectsView = 'gallery';
  let projectsGallery = null;

  function buildGalleryItems(filter) {
    return galleryOrder
      .filter((entry) => filter === 'all' || entry.category === filter)
      .map((entry) => {
        const detail = projectDetails[entry.id];
        const copy = (detail && (detail[currentLang] || detail['pt-BR'])) || {};
        return {
          id: entry.id,
          image: detail ? detail.image : '',
          alt: copy.alt || copy.title || '',
          tag: copy.tag || '',
          label: copy.title || '',
          desc: t(entry.descKey),
          ctaLabel: t('proj.details'),
          repoUrl: detail ? detail.repo : '',
          repoLabel: 'GitHub',
          ariaLabel: `${copy.title || ''} — ${t('proj.details')}`
        };
      });
  }

  function syncProjectsGallery(resetIndex) {
    if (!projectsGalleryMount || !window.AccordionGallery) return;
    const items = buildGalleryItems(activeProjectFilter);
    const defaultIdx = resetIndex ? 0 : undefined;

    if (!projectsGallery) {
      projectsGallery = window.AccordionGallery.create(projectsGalleryMount, {
        items,
        defaultIndex: 0,
        expandRatio: 0.52,
        height: 410,
        gap: 10,
        radius: 14,
        duration: 0.6,
        ease: 'power3.out',
        parallax: 0.5,
        tilt: 8,
        stagger: 0.06,
        trigger: 'hover',
        grayscale: true,
        showLabels: true,
        ariaLabel: t('proj.galleryAria'),
        onSelectActive(item, triggerEl) {
          if (item && item.id) {
            openProjectModal(item.id, triggerEl);
          }
        }
      });
    } else {
      projectsGallery.setItems(items, defaultIdx);
    }
  }

  function applyProjectsView(view) {
    activeProjectsView = view === 'grid' ? 'grid' : 'gallery';
    const isGallery = activeProjectsView === 'gallery';

    projectViewBtns.forEach((btn) => {
      const selected = btn.dataset.projectsView === activeProjectsView;
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-pressed', String(selected));
    });

    if (projectsGalleryWrap) projectsGalleryWrap.hidden = !isGallery;
    if (projectsGrid) projectsGrid.hidden = isGallery;

    if (isGallery && projectsGallery) {
      window.requestAnimationFrame(() => projectsGallery.refresh());
    }
  }

  function applyProjectFilter(filter) {
    activeProjectFilter = filter || 'all';
    projectFilterBtns.forEach((btn) => {
      const isSelected = btn.dataset.filter === activeProjectFilter;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });
    projectCards.forEach((card) => {
      const matches = activeProjectFilter === 'all' || card.dataset.category === activeProjectFilter;
      card.hidden = !matches;
    });
    syncProjectsGallery(true);
  }

  projectFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyProjectFilter(btn.dataset.filter || 'all');
    });
  });

  projectViewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyProjectsView(btn.dataset.projectsView || 'gallery');
    });
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      // ATS export: force a clean, text-first, single-column resume layout.
      activeExpTabBeforePrint = expTabs.find((tab) => tab.classList.contains('is-active')) || expTabs[0] || null;
      document.documentElement.classList.add('ats-print');
      expPanels.forEach((panel) => {
        panel.hidden = panel.id === 'panel-exp-previous';
      });
      window.print();
    });

    window.addEventListener('afterprint', () => {
      document.documentElement.classList.remove('ats-print');
      if (activeExpTabBeforePrint) {
        activateExpTab(activeExpTabBeforePrint);
        activeExpTabBeforePrint = null;
      } else if (expTabs[0]) {
        activateExpTab(expTabs[0]);
      }
    });
  }

  function renderProjectModal(projectId) {
    const project = projectDetails[projectId];
    if (!project || !projectModal) return;
    const copy = project[currentLang] || project['pt-BR'];

    modalImage.src = project.image;
    modalImage.alt = copy.alt;
    modalTag.textContent = copy.tag;
    modalTitle.textContent = copy.title;
    modalSummary.textContent = copy.summary;
    modalRepoLink.href = project.repo;

    if (modalMetrics) {
      modalMetrics.replaceChildren();
      if (Array.isArray(copy.metrics) && copy.metrics.length > 0) {
        copy.metrics.forEach((metric) => {
          const card = document.createElement('div');
          card.className = 'modal-metric';

          const value = document.createElement('strong');
          value.className = 'modal-metric-value';
          value.textContent = metric.value;

          const label = document.createElement('span');
          label.className = 'modal-metric-label';
          label.textContent = metric.label;

          const sub = document.createElement('span');
          sub.className = 'modal-metric-sub';
          sub.textContent = metric.sub;

          card.append(value, label, sub);
          modalMetrics.appendChild(card);
        });
        modalMetrics.hidden = false;
      } else {
        modalMetrics.hidden = true;
      }
    }

    modalFeatures.replaceChildren();
    copy.features.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalFeatures.appendChild(li);
    });

    modalStack.replaceChildren();
    project.stack.forEach((tech) => {
      const li = document.createElement('li');
      li.textContent = tech;
      modalStack.appendChild(li);
    });
  }

  function openProjectModal(projectId, triggerEl) {
    if (!projectDetails[projectId] || !projectModal) return;
    activeProjectId = projectId;
    lastFocusedTrigger = triggerEl || document.activeElement;
    renderProjectModal(projectId);
    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.style.overflow = '';
    activeProjectId = null;
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('[data-project-id]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openProjectModal(trigger.dataset.projectId, trigger);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalCloseFooterBtn) modalCloseFooterBtn.addEventListener('click', closeProjectModal);

  if (projectModal) {
    projectModal.addEventListener('click', (event) => {
      if (event.target === projectModal) closeProjectModal();
    });
  }

  function getModalFocusableElements() {
    if (!projectModal) return [];
    return Array.from(
      projectModal.querySelectorAll(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (projectModal && !projectModal.hidden) {
        closeProjectModal();
        return;
      }
      if (mobileMenuToggle && mobileMenuToggle.getAttribute('aria-expanded') === 'true') {
        setMobileMenuOpen(false);
        mobileMenuToggle.focus();
      }
      return;
    }

    if (event.key === 'Tab' && projectModal && !projectModal.hidden) {
      const focusable = getModalFocusableElements();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const labelSpan = copyEmailBtn.querySelector('span');
      try {
        await navigator.clipboard.writeText(EMAIL_ADDRESS);
      } catch (e) {
        const temp = document.createElement('input');
        temp.value = EMAIL_ADDRESS;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        temp.style.pointerEvents = 'none';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      if (labelSpan) {
        if (copyEmailTimer) clearTimeout(copyEmailTimer);
        labelSpan.textContent = t('contact.copiedEmail');
        copyEmailTimer = setTimeout(() => {
          labelSpan.textContent = t('contact.copyEmail');
          copyEmailTimer = null;
        }, 2200);
      }
    });
  }

  if (contactForm) {
    const formFields = [
      document.getElementById('sender-name'),
      document.getElementById('sender-email'),
      document.getElementById('sender-subject'),
      document.getElementById('sender-message')
    ].filter(Boolean);

    const clearFieldError = (field) => {
      field.classList.remove('is-invalid');
      field.removeAttribute('aria-invalid');
    };

    formFields.forEach((field) => {
      field.addEventListener('input', () => clearFieldError(field));
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const submitter = event.submitter;
      const channel = submitter && submitter.dataset.channel ? submitter.dataset.channel : 'whatsapp';

      const nameField = document.getElementById('sender-name');
      const emailField = document.getElementById('sender-email');
      const subjectField = document.getElementById('sender-subject');
      const messageField = document.getElementById('sender-message');

      formFields.forEach(clearFieldError);

      const name = nameField.value.trim();
      const email = emailField.value.trim();
      const subject = subjectField.value.trim();
      const message = messageField.value.trim();

      const emptyFields = formFields.filter((field) => !field.value.trim());
      if (emptyFields.length > 0) {
        emptyFields.forEach((field) => {
          field.classList.add('is-invalid');
          field.setAttribute('aria-invalid', 'true');
        });
        formFeedback.textContent = t('contact.errRequired');
        formFeedback.className = 'form-feedback is-error';
        emptyFields[0].focus();
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailField.classList.add('is-invalid');
        emailField.setAttribute('aria-invalid', 'true');
        formFeedback.textContent = t('contact.errEmail');
        formFeedback.className = 'form-feedback is-error';
        emailField.focus();
        return;
      }

      const fullMessage =
        currentLang === 'en'
          ? `Hello José Mota! My name is ${name} (${email}).\nSubject: ${subject}\n\n${message}`
          : `Olá, José Mota! Meu nome é ${name} (${email}).\nAssunto: ${subject}\n\n${message}`;

      if (channel === 'email') {
        const mailtoUrl = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullMessage)}`;
        formFeedback.textContent = t('contact.okEmail');
        formFeedback.className = 'form-feedback is-success';
        window.location.href = mailtoUrl;
      } else {
        const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMessage)}`;
        formFeedback.textContent = t('contact.okWhatsapp');
        formFeedback.className = 'form-feedback is-success';
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      }
    });
  }

  function initCursorEffects() {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || prefersReducedMotion) return;

    const spotlight = document.querySelector('.cursor-spotlight');
    const canvas = document.querySelector('.cursor-particles');
    const pointer = {
      targetX: -999,
      targetY: -999,
      x: -999,
      y: -999,
      active: false,
      initialized: false
    };

    let spotlightRafId = 0;

    const syncSpotlightCoords = () => {
      if (!spotlight) return;
      spotlight.style.setProperty('--cursor-x', `${pointer.x.toFixed(1)}px`);
      spotlight.style.setProperty('--cursor-y', `${pointer.y.toFixed(1)}px`);
    };

    const stepPointer = () => {
      const dx = pointer.targetX - pointer.x;
      const dy = pointer.targetY - pointer.y;

      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
        syncSpotlightCoords();
        spotlightRafId = 0;
        return;
      }

      pointer.x += dx * 0.16;
      pointer.y += dy * 0.16;
      syncSpotlightCoords();
      spotlightRafId = window.requestAnimationFrame(stepPointer);
    };

    document.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType === 'touch') return;
        pointer.targetX = event.clientX;
        pointer.targetY = event.clientY;
        pointer.active = true;

        if (!pointer.initialized) {
          pointer.x = pointer.targetX;
          pointer.y = pointer.targetY;
          pointer.initialized = true;
        }

        if (spotlight) {
          spotlight.classList.add('is-active');
          if (!spotlightRafId) {
            spotlightRafId = window.requestAnimationFrame(stepPointer);
          }
        }
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      pointer.active = false;
      if (spotlight) {
        spotlight.classList.remove('is-active');
      }
    });

    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let particleRafId = 0;

    const createParticles = (count) =>
      Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65,
        isHub: index % 5 === 0,
        radius: index % 5 === 0 ? 2.5 + Math.random() * 1.3 : 1.5 + Math.random() * 1.5,
        alpha: index % 5 === 0 ? 0.72 + Math.random() * 0.22 : 0.52 + Math.random() * 0.34
      }));

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(82, Math.max(42, Math.floor((width * height) / 21000)));
      if (particles.length === 0) {
        particles = createParticles(targetCount);
      } else if (particles.length < targetCount) {
        particles = particles.concat(createParticles(targetCount - particles.length));
      } else if (particles.length > targetCount) {
        particles = particles.slice(0, targetCount);
      }
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const rgb = isLight ? '5, 150, 105' : '52, 211, 153';
      const particleAlphaScale = isLight ? 0.85 : 1;
      const linkDist = 145;
      const cursorDist = 220;
      let connectedNodes = 0;

      if (pointer.active) {
        ctx.save();
        ctx.setLineDash([4, 6]);
        ctx.strokeStyle = `rgba(${rgb}, ${isLight ? 0.14 : 0.16})`;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(pointer.x, 0);
        ctx.lineTo(pointer.x, height);
        ctx.moveTo(0, pointer.y);
        ctx.lineTo(width, pointer.y);
        ctx.stroke();
        ctx.restore();
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        let cursorProximity = 0;

        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);

          if (dist > 0 && dist < cursorDist) {
            cursorProximity = 1 - dist / cursorDist;
            connectedNodes += 1;
            const pull = dist > 48 ? 0.024 : -0.022;
            const factor = cursorProximity * pull;
            p.vx += (dx / dist) * factor;
            p.vy += (dy / dist) * factor;
          }
        }

        // Gentle damping keeps drift smooth after cursor attraction
        p.vx *= 0.99;
        p.vy *= 0.99;

        const speed = Math.hypot(p.vx, p.vy);
        if (speed < 0.16) {
          p.vx += (Math.random() - 0.5) * 0.06;
          p.vy += (Math.random() - 0.5) * 0.06;
        } else if (speed > 1.35) {
          p.vx = (p.vx / speed) * 1.35;
          p.vy = (p.vy / speed) * 1.35;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -14) p.x = width + 14;
        else if (p.x > width + 14) p.x = -14;
        if (p.y < -14) p.y = height + 14;
        else if (p.y > height + 14) p.y = -14;

        if (cursorProximity > 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${(cursorProximity * (isLight ? 0.18 : 0.26)).toFixed(3)})`;
          ctx.fill();
        }

        const dotAlpha = Math.min(1, p.alpha * particleAlphaScale + cursorProximity * 0.25);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius + cursorProximity * 0.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${dotAlpha.toFixed(3)})`;
        ctx.fill();

        if (p.isHub && cursorProximity > 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius + 4 + cursorProximity * 2, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${rgb}, ${(cursorProximity * (isLight ? 0.42 : 0.58)).toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        if (cursorProximity > 0) {
          const lineAlpha = cursorProximity * (isLight ? 0.55 : 0.72);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(${rgb}, ${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = 1.3;
          ctx.stroke();
        }

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const pdx = q.x - p.x;
          const pdy = q.y - p.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < linkDist) {
            const lineAlpha = (1 - pdist / linkDist) * (isLight ? 0.26 : 0.38);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rgb}, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      if (pointer.active) {
        const label = `x:${Math.round(pointer.x)} y:${Math.round(pointer.y)} | n:${connectedNodes}`;
        ctx.font = '500 10.5px "JetBrains Mono", ui-monospace, monospace';
        const metrics = ctx.measureText(label);
        const padX = 7;
        const boxW = metrics.width + padX * 2;
        const boxH = 20;
        const boxX = pointer.x + 14 + boxW > width - 8 ? pointer.x - boxW - 14 : pointer.x + 14;
        const boxY = pointer.y - 26 < 8 ? pointer.y + 14 : pointer.y - 26;

        ctx.fillStyle = isLight ? 'rgba(255, 255, 255, 0.88)' : 'rgba(7, 12, 10, 0.84)';
        ctx.strokeStyle = `rgba(${rgb}, ${isLight ? 0.4 : 0.45})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(boxX, boxY, boxW, boxH, 5);
        } else {
          ctx.rect(boxX, boxY, boxW, boxH);
        }
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = `rgba(${rgb}, ${isLight ? 0.95 : 0.92})`;
        ctx.textBaseline = 'middle';
        ctx.fillText(label, boxX + padX, boxY + boxH / 2 + 0.5);
      }

      particleRafId = window.requestAnimationFrame(drawParticles);
    };

    const startParticles = () => {
      if (!particleRafId && !document.hidden) {
        particleRafId = window.requestAnimationFrame(drawParticles);
      }
    };

    const stopParticles = () => {
      if (particleRafId) {
        window.cancelAnimationFrame(particleRafId);
        particleRafId = 0;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopParticles();
      else startParticles();
    });
    startParticles();
  }

  function initPortfolioMagnets() {
    if (!window.Magnet || typeof window.Magnet.enhance !== 'function') return;

    const brand = document.querySelector('.brand');
    if (brand) {
      window.Magnet.enhance(brand, {
        padding: 50,
        magnetStrength: 3.5,
        maxOffset: 8,
        scale: 1.03,
        spring: { stiffness: 190, damping: 18, mass: 1 }
      });
    }

    if (printBtn) {
      window.Magnet.enhance(printBtn, {
        padding: 60,
        magnetStrength: 2.8,
        maxOffset: 10,
        tilt: 5,
        scale: 1.04,
        spring: { stiffness: 180, damping: 16, mass: 1 }
      });
    }

    const photoWrap = document.querySelector('.photo-wrap');
    if (photoWrap) {
      window.Magnet.enhance(photoWrap, {
        padding: 75,
        magnetStrength: 5,
        maxOffset: 10,
        tilt: 9,
        scale: 1.03,
        spring: { stiffness: 150, damping: 18, mass: 1 }
      });
    }

    document.querySelectorAll('.contact-actions .action-pill').forEach((pill) => {
      window.Magnet.enhance(pill, {
        padding: 52,
        magnetStrength: 2.8,
        maxOffset: 10,
        tilt: 5,
        scale: 1.04,
        spring: { stiffness: 185, damping: 16, mass: 1 }
      });
    });

    document.querySelectorAll('.kpi-strip .kpi-card').forEach((card) => {
      window.Magnet.enhance(card, {
        padding: 48,
        magnetStrength: 6.5,
        maxOffset: 8,
        tilt: 6.5,
        scale: 1.03,
        wrapperClassName: 'magnet-wrapper--card',
        spring: { stiffness: 175, damping: 17, mass: 1 }
      });
    });

    document.querySelectorAll('.project-details-btn').forEach((btn) => {
      window.Magnet.enhance(btn, {
        padding: 55,
        magnetStrength: 2.8,
        maxOffset: 9,
        tilt: 4,
        scale: 1.04,
        spring: { stiffness: 185, damping: 16, mass: 1 }
      });
    });

    document.querySelectorAll('.edu-grid .edu-card').forEach((card) => {
      window.Magnet.enhance(card, {
        padding: 48,
        magnetStrength: 8.5,
        maxOffset: 8,
        tilt: 5.5,
        scale: 1.02,
        wrapperClassName: 'magnet-wrapper--card',
        spring: { stiffness: 165, damping: 18, mass: 1 }
      });
    });

    if (typeof window.Magnet.enhanceInner === 'function') {
      document.querySelectorAll('.skills-list li').forEach((item) => {
        window.Magnet.enhanceInner(item, {
          padding: 40,
          magnetStrength: 3,
          maxOffset: 8,
          tilt: 5.5,
          scale: 1.06,
          wrapperClassName: 'magnet-list-item',
          spring: { stiffness: 190, damping: 15, mass: 1 }
        });
      });

      document.querySelectorAll('.soft-skills-list li').forEach((item) => {
        window.Magnet.enhanceInner(item, {
          padding: 38,
          magnetStrength: 3.2,
          maxOffset: 7,
          tilt: 5,
          scale: 1.06,
          wrapperClassName: 'magnet-list-item',
          spring: { stiffness: 190, damping: 15, mass: 1 }
        });
      });
    }

    document.querySelectorAll('.contact-quick-links .whatsapp-cta, .contact-quick-links .copy-email-btn').forEach((btn) => {
      window.Magnet.enhance(btn, {
        padding: 60,
        magnetStrength: 3.2,
        maxOffset: 9,
        tilt: 4,
        scale: 1.02,
        wrapperClassName: 'magnet-wrapper--block',
        spring: { stiffness: 175, damping: 17, mass: 1 }
      });
    });

    document.querySelectorAll('.contact-form .btn-submit').forEach((btn) => {
      window.Magnet.enhance(btn, {
        padding: 55,
        magnetStrength: 3.2,
        maxOffset: 9,
        tilt: 4,
        scale: 1.02,
        wrapperClassName: 'magnet-wrapper--flex',
        spring: { stiffness: 175, damping: 17, mass: 1 }
      });
    });

    if (modalRepoLink) {
      window.Magnet.enhance(modalRepoLink, {
        padding: 55,
        magnetStrength: 3.2,
        maxOffset: 9,
        tilt: 4,
        scale: 1.02,
        wrapperClassName: 'magnet-wrapper--modal-cta',
        spring: { stiffness: 180, damping: 16, mass: 1 }
      });
    }

    const whatsappFab = document.querySelector('.whatsapp-fab');
    if (whatsappFab) {
      window.Magnet.enhance(whatsappFab, {
        padding: 85,
        magnetStrength: 2.1,
        maxOffset: 14,
        tilt: 7,
        scale: 1.08,
        wrapperClassName: 'magnet-wrapper--fab-whatsapp',
        spring: { stiffness: 195, damping: 14, mass: 1 }
      });
    }

    if (backToTopBtn) {
      window.Magnet.enhance(backToTopBtn, {
        padding: 75,
        magnetStrength: 2.2,
        maxOffset: 12,
        tilt: 6,
        scale: 1.07,
        wrapperClassName: 'magnet-wrapper--fab-top',
        spring: { stiffness: 195, damping: 14, mass: 1 }
      });
    }
  }

  initCursorEffects();
  initScrollIndicators();
  initPortfolioMagnets();
  syncProjectsGallery(true);
  applyProjectsView('gallery');
  applyLanguage(currentLang);
})();
