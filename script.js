(function () {
  const WHATSAPP_NUMBER = '5585985221780';
  const EMAIL_ADDRESS = 'jomosine@hotmail.com';
  const THEME_KEY = 'portfolio_theme';
  const LANG_KEY = 'portfolio_lang';

  const translations = {
    'pt-BR': {
      'doc.title': 'Portfólio — José Mota e Silva Neto',
      'nav.aria': 'Navegação principal',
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
      'hero.aria': 'Informações pessoais',
      'hero.status': 'Disponível para estágio ou vaga júnior',
      'hero.headline': 'Análise e Desenvolvimento de Sistemas • Full Stack • Análise de Dados',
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
      'skills.s1': 'Algoritmos',
      'skills.s2': 'Lógica de Programação',
      'skills.s7': 'Git e GitHub',
      'proj.title': 'Projetos Práticos',
      'proj.t1': 'Aplicação',
      'proj.n1': 'Calculadora FIES',
      'proj.d1': 'Aplicação prática para simulação e cálculo de financiamento estudantil (FIES).',
      'proj.t2': 'Aplicação',
      'proj.n2': 'Calculadora IMC',
      'proj.d2': 'Aplicação prática para cálculo de Índice de Massa Corporal.',
      'proj.d3': 'Projeto prático de desenvolvimento web publicado no GitHub.',
      'proj.t4': 'Portfólio',
      'proj.n4': 'Meu Portfólio',
      'proj.d4': 'Repositório deste portfólio web pessoal com HTML5, CSS3 e JavaScript.',
      'proj.cta': 'Ver no GitHub',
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
      'nav.aria': 'Primary navigation',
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
      'hero.aria': 'Personal information',
      'hero.status': 'Open to Internship or Junior Roles',
      'hero.headline': 'Systems Analysis & Development • Full Stack • Data Analysis',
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
      'skills.s1': 'Algorithms',
      'skills.s2': 'Programming Logic',
      'skills.s7': 'Git & GitHub',
      'proj.title': 'Practical Projects',
      'proj.t1': 'App',
      'proj.n1': 'FIES Calculator',
      'proj.d1': 'Practical application for student loan (FIES) simulation and calculation.',
      'proj.t2': 'App',
      'proj.n2': 'BMI Calculator',
      'proj.d2': 'Practical application for calculating Body Mass Index.',
      'proj.d3': 'Practical web development project published on GitHub.',
      'proj.t4': 'Portfolio',
      'proj.n4': 'My Portfolio',
      'proj.d4': 'Repository for this personal web portfolio built with HTML5, CSS3, and JavaScript.',
      'proj.cta': 'View on GitHub',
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

  let currentLang = document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'pt-BR';
  let currentTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

  const themeToggleBtn = document.getElementById('theme-toggle');
  const langButtons = document.querySelectorAll('.lang-btn');
  const printBtn = document.getElementById('print-btn');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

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

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const labelSpan = copyEmailBtn.querySelector('span');
      try {
        await navigator.clipboard.writeText(EMAIL_ADDRESS);
      } catch (e) {
        const temp = document.createElement('input');
        temp.value = EMAIL_ADDRESS;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      if (labelSpan) {
        labelSpan.textContent = t('contact.copiedEmail');
        setTimeout(() => {
          labelSpan.textContent = t('contact.copyEmail');
        }, 2200);
      }
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const submitter = event.submitter;
      const channel = submitter && submitter.dataset.channel ? submitter.dataset.channel : 'whatsapp';

      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const subject = document.getElementById('sender-subject').value.trim();
      const message = document.getElementById('sender-message').value.trim();

      if (!name || !email || !subject || !message) {
        formFeedback.textContent = t('contact.errRequired');
        formFeedback.className = 'form-feedback is-error';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.textContent = t('contact.errEmail');
        formFeedback.className = 'form-feedback is-error';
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

  applyLanguage(currentLang);
})();
