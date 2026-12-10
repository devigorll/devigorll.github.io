/*==================================================
PORTFÓLIO - IGOR CRUZ
projects-data.js

Dados dos projetos, levantados dos repositórios públicos
de github.com/devigorll (README, arquivos e linguagens).

- category: dados | sistemas | web | estudos
- languages: porcentagem de linguagens informada pelo GitHub
- created: mês de criação do repositório (AAAA-MM)
- demo: só aparece quando existe uma versão publicada e acessível
- images: capturas em assets/images/projetos/<slug>/
==================================================*/

window.PROJECT_CATEGORIES = [
    { id: "todos",    label: "Todos" },
    { id: "dados",    label: "Dados & Analytics" },
    { id: "sistemas", label: "Back-end & Sistemas" },
    { id: "web",      label: "Web & Produtos" },
    { id: "estudos",  label: "Estudos & Didática" }
];

const shots = (slug, count) =>
    Array.from({ length: count }, (_, i) =>
        `assets/images/projetos/${slug}/${String(i + 1).padStart(2, "0")}.webp`);

window.PROJECTS = [

    /*------------------ DADOS & ANALYTICS ------------------*/

    {
        slug: "people-analytics",
        title: "People Analytics: Análise de Atrito",
        category: "dados",
        featured: true,
        status: "Em desenvolvimento",
        created: "2026-05",
        description: "Antecipa a evasão de talentos (turnover) com análise de sobrevivência e automatiza a Matriz 9-Box, cruzando o risco de saída com o potencial de cada profissional para apoiar planos de retenção e sucessão. Base IBM HR Analytics.",
        stack: ["Python", "Pandas", "NumPy", "Lifelines", "Scikit-Learn", "Matplotlib", "Seaborn", "Jupyter"],
        languages: [["Jupyter Notebook", 99.1], ["Python", 0.9]],
        repo: "https://github.com/devigorll/analise_atrito",
        images: shots("people-analytics", 4)
    },
    {
        slug: "monitoramento-logistico",
        title: "Monitoramento Logístico",
        category: "dados",
        featured: true,
        status: "Em desenvolvimento",
        created: "2026-06",
        description: "Simulação de uma operação logística de ponta a ponta: banco relacional no SQL Server, carga de dados sintéticos com Faker, camada de views analíticas, análise exploratória e dashboard de KPIs no Power BI sobre entregas, frota, frete e centros de distribuição.",
        stack: ["SQL Server", "T-SQL", "Python", "Faker", "Pandas", "Seaborn", "Power BI"],
        languages: [["Jupyter Notebook", 80], ["Python", 14.2], ["T-SQL", 5.8]],
        repo: "https://github.com/devigorll/analise_monitoramento",
        images: shots("monitoramento-logistico", 5)
    },
    {
        slug: "nexumlog",
        title: "NexumLog",
        category: "dados",
        featured: true,
        created: "2026-09",
        description: "Automação e monitoramento logístico: um PostgreSQL no Supabase conectado a workflows no n8n que simulam pedidos, disparam confirmações por webhook e enviam por e-mail relatórios de SLA e de estoque com gráficos gerados no QuickChart.",
        stack: ["Supabase", "PostgreSQL", "PL/pgSQL", "n8n", "JavaScript", "Python", "Faker", "QuickChart"],
        languages: [["Jupyter Notebook", 80.5], ["HTML", 10.2], ["JavaScript", 7.5], ["PL/pgSQL", 1.8]],
        repo: "https://github.com/devigorll/nexumlog",
        images: shots("nexumlog", 6)
    },
    {
        slug: "brasileirao",
        title: "Análise Brasileirão 2024",
        category: "dados",
        status: "Concluído",
        created: "2026-05",
        description: "Trabalho final de Estrutura de Dados na FATEC Jundiaí, feito em dupla: tratamento, análise exploratória e visualização estatística dos dados do Brasileirão 2024, apresentados em um dashboard interativo.",
        stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Streamlit"],
        languages: [["Jupyter Notebook", 87.4], ["Python", 12.6]],
        repo: "https://github.com/devigorll/analise_brasileirao",
        images: shots("brasileirao", 2)
    },
    {
        slug: "controle-vagas",
        title: "ControleVagas",
        category: "dados",
        created: "2026-08",
        description: "Auditoria de ocupação de estacionamento: processa planilhas de acesso, cruza horários de entrada e saída para encontrar veículos acima da cota de cada sala, exporta o relatório de excedentes e mostra os KPIs em um dashboard.",
        stack: ["Python", "Pandas", "NumPy", "Plotly", "Streamlit", "OpenPyXL"],
        languages: [["Python", 88.4], ["Jupyter Notebook", 11.6]],
        repo: "https://github.com/devigorll/controle_vagas_python",
        images: []
    },

    /*------------------ BACK-END & SISTEMAS ------------------*/

    {
        slug: "trooper-api",
        title: "Trooper API",
        category: "sistemas",
        featured: true,
        created: "2026-09",
        description: "API REST para gerenciar Stormtroopers, patentes e esquadrões, com arquitetura em camadas (routers, schemas e services), validação com Pydantic, SQL Server via SQLAlchemy e documentação automática no Swagger.",
        stack: ["Python", "FastAPI", "SQLAlchemy", "Pydantic", "SQL Server", "PyODBC", "Uvicorn"],
        languages: [["Python", 68.8], ["Jupyter Notebook", 18.7], ["T-SQL", 12.5]],
        repo: "https://github.com/devigorll/trooper_API",
        images: shots("trooper-api", 5)
    },
    {
        slug: "delivery-api",
        title: "API de Delivery",
        category: "sistemas",
        status: "Em desenvolvimento",
        created: "2026-08",
        description: "Back-end de um sistema de delivery de pizzaria, feito acompanhando o curso de FastAPI da Hashtag Programação: rotas de autenticação e de pedidos, OAuth2 com JWT, senhas com Bcrypt e migrações com Alembic.",
        stack: ["Python", "FastAPI", "SQLAlchemy", "Pydantic", "JWT", "Bcrypt", "Alembic", "SQLite"],
        languages: [["Python", 97.2], ["Mako", 2.8]],
        repo: "https://github.com/devigorll/fastAPI",
        images: []
    },
    {
        slug: "help-desk",
        title: "Help Desk",
        category: "sistemas",
        status: "Concluído",
        created: "2026-07",
        description: "Sistema de gerenciamento de chamados de suporte técnico, com banco no SQL Server, funções de integração em Python, carga de dados de teste com Faker e interface web em Streamlit.",
        stack: ["Python", "SQL Server", "PyODBC", "Streamlit", "Pandas", "Altair", "Faker"],
        languages: [["Python", 76.4], ["Jupyter Notebook", 16.6], ["T-SQL", 7]],
        repo: "https://github.com/devigorll/help_desk",
        images: shots("help-desk", 5)
    },
    {
        slug: "smart-stock",
        title: "Smart Stock",
        category: "sistemas",
        status: "Em desenvolvimento",
        created: "2026-07",
        description: "Sistema de gerenciamento e controle de estoque, com funções de conexão, cadastro e manipulação de produtos no SQL Server e interface em Streamlit.",
        stack: ["Python", "SQL Server", "Streamlit"],
        languages: [["Python", 84], ["T-SQL", 16]],
        repo: "https://github.com/devigorll/smart_stock",
        images: shots("smart-stock", 3)
    },

    /*------------------ WEB & PRODUTOS ------------------*/

    {
        slug: "hibook",
        title: "Hibook",
        category: "web",
        featured: true,
        status: "Em desenvolvimento",
        created: "2026-10",
        description: "Biblioteca virtual pessoal: estante com busca e filtros, cadastro de livros por título, autor ou ISBN com capa automática, progresso de leitura, avaliações, anotações e listas reordenáveis. Cada conta vê só os próprios livros (Supabase Auth + RLS).",
        stack: ["JavaScript", "HTML", "CSS", "Supabase", "PostgreSQL", "Vercel"],
        languages: [["JavaScript", 70.6], ["CSS", 26.7], ["HTML", 1.8]],
        repo: "https://github.com/devigorll/hibook",
        demo: "https://hibook.vercel.app",
        images: shots("hibook", 5)
    },
    {
        slug: "vertice-urban",
        title: "Vértice Urban",
        category: "web",
        featured: true,
        created: "2026-12",
        description: "Loja virtual de moda urbana com vitrine pública (catálogo com filtros, sacola e pedido pelo WhatsApp) e painel administrativo com estoque, vendas, dashboard de faturamento, autenticação em duas etapas e isolamento multi-loja via RLS.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
        languages: [["TypeScript", 89.7], ["JavaScript", 7], ["CSS", 3.3]],
        repo: "https://github.com/devigorll/vertice-urban",
        demo: "https://vertice-urban-blue.vercel.app",
        images: shots("vertice-urban", 1)
    },
    {
        slug: "novatech",
        title: "NovaTech Assistência Técnica",
        category: "web",
        created: "2026-12",
        description: "Plataforma para assistência técnica de celulares: site com pedido de orçamento, acompanhamento da ordem de serviço por link e loja de peças; painel com OS, clientes, estoque, vendas, MFA e auditoria, sobre uma base Supabase multiempresa.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PL/pgSQL"],
        languages: [["TypeScript", 49.6], ["PL/pgSQL", 43.3], ["JavaScript", 5.7], ["CSS", 1.4]],
        repo: "https://github.com/devigorll/assistencia",
        images: []
    },
    {
        slug: "forno-doro",
        title: "Forno d'Oro",
        category: "web",
        created: "2026-11",
        description: "Pedidos por QR Code para restaurantes: o cliente pede pelo celular na mesa e a cozinha recebe em tempo real. Preços recalculados no servidor por funções do banco, acesso da equipe protegido por RLS e geração de QR Codes por mesa.",
        stack: ["JavaScript", "HTML", "CSS", "Supabase", "Realtime", "Vercel"],
        languages: [["JavaScript", 46.6], ["CSS", 32.8], ["PL/pgSQL", 17.4], ["HTML", 3.2]],
        repo: "https://github.com/devigorll/forno-doro",
        images: []
    },
    {
        slug: "starhub",
        title: "StarHub",
        category: "web",
        created: "2026-11",
        description: "Hub pessoal para centralizar projetos e aplicações web: login com cookie assinado, cadastro de projetos com várias URLs, busca com atalhos, favoritos e backup em JSON. Os dados ficam em um repositório privado, gravados pela API do GitHub.",
        stack: ["JavaScript", "HTML", "CSS", "Vercel Functions", "GitHub API"],
        languages: [["JavaScript", 57.8], ["CSS", 30.6], ["HTML", 11.6]],
        repo: "https://github.com/devigorll/starhub",
        demo: "https://starhub-lac.vercel.app",
        demoLabel: "Acesso restrito",
        images: shots("starhub", 1)
    },
    {
        slug: "tem-de-tudo",
        title: "Tem de Tudo",
        category: "web",
        created: "2026-11",
        description: "Landing page e cardápio digital com carrinho e envio do pedido pelo WhatsApp, sem backend: catálogo e dados da loja configuráveis em um único arquivo, tema claro e escuro.",
        stack: ["HTML", "CSS", "JavaScript", "Vercel"],
        languages: [["JavaScript", 60], ["HTML", 40]],
        repo: "https://github.com/devigorll/tem-de-tudo",
        demo: "https://temdetudo-beryl.vercel.app",
        images: shots("tem-de-tudo", 1)
    },
    {
        slug: "espetaria-cortez",
        title: "Espetaria Cortês",
        category: "web",
        created: "2026-11",
        description: "Landing page e cardápio digital feitos sob encomenda para a Espetaria Cortês: produtos por categoria, galeria, banners, seção institucional e layout responsivo.",
        stack: ["HTML", "CSS", "JavaScript", "Vercel"],
        languages: [["JavaScript", 59], ["HTML", 41]],
        repo: "https://github.com/devigorll/espetaria-cortez",
        images: []
    },
    {
        slug: "gui-corts",
        title: "Gui Corts",
        category: "web",
        created: "2026-11",
        description: "Landing page da barbearia Gui Corts, com alternância de tema claro e escuro, carrossel de cortes e navegação suave entre as seções.",
        stack: ["HTML", "CSS", "JavaScript"],
        languages: [["CSS", 37.8], ["HTML", 35.4], ["JavaScript", 26.8]],
        repo: "https://github.com/devigorll/gui-corts",
        demo: "https://guicorts-neon.vercel.app",
        images: shots("gui-corts", 1)
    },
    {
        slug: "ritmo",
        title: "Ritmo",
        category: "web",
        created: "2026-08",
        description: "App de foco para estudo e trabalho: relógio estilo flip, Pomodoro com contador de ciclos e alerta sonoro via Web Audio API, timer personalizável, horário de Brasília e tema claro e escuro.",
        stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
        languages: [["JavaScript", 43.5], ["CSS", 34.1], ["HTML", 22.3]],
        repo: "https://github.com/devigorll/ritmo",
        demo: "https://devigorll.github.io/ritmo/",
        images: shots("ritmo", 1)
    },

    /*------------------ ESTUDOS & DIDÁTICA ------------------*/

    {
        slug: "dataverse",
        title: "DataVerse: Minicurso de Python",
        category: "estudos",
        status: "Em desenvolvimento",
        created: "2026-07",
        description: "Minicurso prático de Python em 11 notebooks, do primeiro print() a um projeto final. Nasceu da experiência dando aulas de Excel e serve como material de apoio para quem está começando.",
        stack: ["Python", "Jupyter"],
        languages: [["Jupyter Notebook", 100]],
        repo: "https://github.com/devigorll/data_verse",
        images: []
    },
    {
        slug: "ciencia-de-dados",
        title: "Curso de Ciência de Dados",
        category: "estudos",
        created: "2026-05",
        description: "Arquivos das aulas do curso de Ciência de Dados: exercícios, tratamento de dados e geração de gráficos em notebooks.",
        stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter"],
        languages: [["Jupyter Notebook", 100]],
        repo: "https://github.com/devigorll/cursocienciadedados",
        images: []
    },
    {
        slug: "fatec-estrutura",
        title: "Estrutura de Dados (FATEC)",
        category: "estudos",
        created: "2026-05",
        description: "Exercícios da disciplina de Estrutura de Dados: listas, matrizes com NumPy, leitura de CSV e consumo da API de objetos próximos da Terra (NEO) da NASA.",
        stack: ["Python", "NumPy", "Requests"],
        languages: [["Python", 100]],
        repo: "https://github.com/devigorll/fatec_estrutura",
        images: []
    },
    {
        slug: "streamlit-estudos",
        title: "Estudos com Streamlit",
        category: "estudos",
        created: "2026-05",
        description: "Primeiros aplicativos em Streamlit: um dashboard de análise de vendas a partir de um CSV e uma calculadora de IMC.",
        stack: ["Python", "Streamlit", "Pandas"],
        languages: [["Python", 100]],
        repo: "https://github.com/devigorll/streamlit_estudos",
        images: []
    },
    {
        slug: "analise-latencia",
        title: "Análise de Latência",
        category: "estudos",
        created: "2026-04",
        description: "Simulação de latência de servidor com matrizes NumPy: injeção de ruído, média, desvio padrão, contagem de picos e gráfico com Matplotlib.",
        stack: ["Python", "NumPy", "Matplotlib"],
        languages: [["Python", 100]],
        repo: "https://github.com/devigorll/analise_latencia",
        images: []
    },
    {
        slug: "sensores-numat",
        title: "Sensores NUMAT",
        category: "estudos",
        created: "2026-04",
        description: "Análise de leituras de dois sensores ao longo de 24 horas com NumPy: leituras zeradas e valores fora da faixa substituídos pela mediana, médias por sensor e matriz de eficiência.",
        stack: ["Python", "NumPy", "Matplotlib"],
        languages: [["Python", 100]],
        repo: "https://github.com/devigorll/sensores_numat",
        images: []
    }
];
