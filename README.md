# Portfólio — José Mota e Silva Neto

Portfólio web profissional e currículo interativo de **José Mota e Silva Neto** — Estudante de Análise e Desenvolvimento de Sistemas e Desenvolvedor Full Stack com foco em **Desenvolvimento Web** e **Análise de Dados**.

🌐 **Acesse online:** [portifolio-two-ashy-21.vercel.app](https://portifolio-two-ashy-21.vercel.app/)

![Capa do Portfólio](assets/og-cover.png)

## ✨ Funcionalidades

- **Internacionalização (PT-BR / EN):** tradução completa da interface, projetos, modais e links de contato, com preferência salva em `localStorage`.
- **Tema Dark / Light:** estética dark-tech esmeralda com alternância instantânea e persistência local sem flash de tema.
- **Exportação de Currículo em PDF (ATS-friendly):** botão **Salvar PDF** com folha de estilo dedicada (`@media print` + `html.ats-print`) que gera um currículo limpo de 1 página em A4 otimizado para leitura por sistemas ATS, preservando URLs clicáveis e visíveis.
- **Portfólio Interativo de Projetos:** **Galeria Acordeão** com animações GSAP (rotação 3D, parallax interno, grayscale-para-cor e alternância entre *Galeria* e *Grade*), filtros por categoria (*Dados*, *Full Stack*, *Web / Apps*) e modal acessível com foco travado (*focus trap*), métricas, funcionalidades, stack e link direto para o GitHub.
- **Experiência em Abas Acessíveis:** navegação por clique e teclado (`ArrowLeft` / `ArrowRight`) entre experiência atual e experiências anteriores.
- **Contato Direto:** formulário com validação e destaque de campos inválidos, envio formatado via **WhatsApp** ou **E-mail**, e botão para copiar e-mail com um clique.
- **Navegação Responsiva & Acessibilidade:** menu mobile colapsável, barra de progresso de leitura, *scroll spy* destacando a seção ativa, link *skip-to-content* e botão voltar ao topo.
- **Efeitos Visuais & Microinterações:** *spotlight* de cursor, rede de partículas conectadas em Canvas, barra de progresso temática com telemetria (`// 03 · 39%`) e efeito **Magnet** com física de mola e inclinação 3D nos botões e CTAs (desativados automaticamente em dispositivos touch ou quando `prefers-reduced-motion: reduce` está ativo).

## 🛠️ Tecnologias Utilizadas

- **HTML5** semântico + metadados Open Graph, Twitter Card e JSON-LD (`schema.org/Person`)
- **CSS3** (Custom Properties, Grid, Flexbox, `@media print` / ATS, responsivo)
- **JavaScript (Vanilla)** sem dependências externas

## 📁 Estrutura do Projeto

```text
.
├── index.html              # Página principal do portfólio
├── styles.css              # Estilos (Dark/Light, responsivo, animações e Print/ATS)
├── accordion-gallery.css   # Estilos da galeria acordeão 3D de projetos
├── accordion-gallery.js    # Galeria acordeão interativa (GSAP + fallback CSS)
├── magnet.js               # Motor de física de mola (efeito Magnet inspirado no React Bits)
├── script.js               # i18n, tema, modal, filtros, formulário, scroll spy e partículas
├── foto-perfil.jpg     # Foto de perfil
├── assets/
│   ├── favicon.svg     # Ícone do navegador
│   ├── og-cover.png    # Imagem de compartilhamento (Open Graph / Twitter)
│   └── projects/       # Capturas de tela dos projetos
└── Currículum/         # Versão anterior (legada) do currículo em HTML/CSS
```

## 🚀 Como Executar Localmente

Por ser um projeto estático puro, basta abrir o `index.html` diretamente no navegador ou servir a pasta com um servidor HTTP local:

```bash
python3 -m http.server 8000
```

Depois, acesse `http://localhost:8000`.

## 📬 Contato

- **LinkedIn:** [linkedin.com/in/mota-neto-data](https://www.linkedin.com/in/mota-neto-data/)
- **GitHub:** [github.com/jomosine](https://github.com/jomosine)
- **E-mail:** jomosine@hotmail.com
