# 🎓 BICT UFMA - Relatório de Apresentação do Projeto & Arquitetura

> **Portal Institucional, Gerenciador de Conteúdo White Label e Simulador Interativo de Grade Curricular para as Engenharias do BICT (UFMA)**
>
> 👨‍💻 **Autor & Desenvolvedor:** Antonio Marcos Patrício Castro

---

## 📌 Sumário Executivo

O projeto **BICT Site** é uma solução web integrada e moderna desenvolvida por **Antonio Marcos Patrício Castro** para atender às demandas de comunicação institucional, gestão de conteúdo e acompanhamento acadêmico do **Bacharelado Interdisciplinar em Ciência e Tecnologia (BICT)** da **Universidade Federal do Maranhão (UFMA)**.

A plataforma une três pilares essenciais:
1. **Portal Público Institucional**: Comunicação transparente com estudantes, docentes e comunidade, apresentando notícias, documentos, editais e estrutura acadêmica.
2. **Simulador Interativo de Grade Curricular (`/engenharias`)**: Ferramenta dinâmica de planejamento para os estudantes das 5 ênfases de Engenharia (Computação, Civil, Mecânica, Ambiental e Sanitária, Aeroespacial), com cálculo em tempo real de horas, pré-requisitos, caminho crítico e simulação de matrículas.
3. **Painel Administrativo CMS White Label (`/admin`)**: Sistema de gerenciamento que permite controle total de páginas, notícias, menus, temas, cores e blocos da landing page sem necessidade de alteração de código.

---

## 🛠️ Stack Tecnológica

| Camada | Tecnologia | Descrição |
| :--- | :--- | :--- |
| **Framework Web** | [Next.js](https://nextjs.org/) (App Router) | Renderização híbrida (SSR / CSR / Server Components) e alta performance |
| **Linguagem** | [TypeScript](https://www.typescriptlang.org/) | Tipagem estática, segurança em tempo de compilação e manutenibilidade |
| **Estilização** | [Tailwind CSS](https://tailwindcss.com/) | Design responsivo, suporte nativo a tema claro/escuro (*Dark Mode*) |
| **Banco de Dados & ORM** | [Prisma ORM](https://www.prisma.io/) + SQLite / PostgreSQL | Modelagem relacional e migrações estruturadas |
| **Ícones & UI Components** | [Lucide React](https://lucide.dev/) + Radix UI | Componentes acessíveis, consistentes e modernos |
| **Deploy & Infraestrutura** | Docker + Easypanel | Ambientes de homologação e produção conteinerizados |

---

## 🖥️ Tour Visual e Descrição Detalhada das Telas

---

### 1. 🏠 Página Inicial (Home Pública)
* **URL:** `https://i9web-antonio-grade.om9wri.easypanel.host/`
* **Arquivo Fonte:** [`src/app/(public)/page.tsx`](file:///c:/Projetos/bict_site/src/app/(public)/page.tsx) | [`src/components/public/LandingPageRenderer.tsx`](file:///c:/Projetos/bict_site/src/components/public/LandingPageRenderer.tsx)

![Página Inicial](screenshots/01_home_publica.png)

#### Destaques da Interface e Funcionalidades:
* **Cabeçalho com Navegação Rápida:** Logomarca do BICT, links diretos para seções institucionais (*Início*, *Engenharias*, *Notícias*, *Documentos*, *Contato*), campo de busca unificada e alternador de tema claro/escuro.
* **Banner Hero Institucional:** Apresentação de alto impacto com o slogan *"Formando os Profissionais do Futuro"*, introdução ao modelo pedagógico interdisciplinar e botões com chamadas para ação (*Conheça os Cursos*, *Monte sua Grade*).
* **Grid de Indicadores Estratégicos:** Painel com métricas institucionais do curso (número de ingressantes, ênfases ativas, nota MEC, projetos de pesquisa).
* **Mural de Notícias e Avisos:** Feed visual com os comunicados mais recentes, filtrados por categoria (*Eventos*, *Acadêmico*, *Geral*) com imagens de destaque e datas.
* **Rodapé Institucional:** Links úteis, canais de atendimento, redes sociais e informações de contato da coordenação.

---

### 2. 🎓 Simulador Interativo de Grade Curricular
* **URL:** `https://i9web-antonio-grade.om9wri.easypanel.host/engenharias`
* **Arquivo Fonte:** [`src/app/(public)/engenharias/page.tsx`](file:///c:/Projetos/bict_site/src/app/(public)/engenharias/page.tsx) | [`src/components/grade-computacao/GradeApp.tsx`](file:///c:/Projetos/bict_site/src/components/grade-computacao/GradeApp.tsx)

![Grade Curricular Interativa](screenshots/02_engenharias_grade_curricular.png)

#### Ênfases Disponíveis:
1. 💻 **Engenharia de Computação (NT4)** — 11 Semestres · 3.940 horas
2. 🏗️ **Engenharia Civil (NT1)** — 10 Semestres · 4.690 horas
3. ⚙️ **Engenharia Mecânica (NT2)** — 10 Semestres · 5.150 horas
4. 🍃 **Engenharia Ambiental e Sanitária (NT3)** — 10 Semestres · 6.810 horas
5. 🚀 **Engenharia Aeroespacial (NT5)** — 10 Semestres · 5.050 horas

#### Principais Recursos do Simulador:
* **Cálculo de Progresso em Tempo Real:** Atualiza instantaneamente o percentual concluído (`% Concluído`), matérias concluídas, matérias em andamento (*Cursando*) e horas acumuladas vs. horas totais.
* **Mapeamento de Pré-Requisitos e Co-Requisitos:** Ao interagir com uma disciplina, a interface destaca visualmente quais matérias liberam ou dependem dela.
* **Seleção de Turno:** Alternância rápida entre turnos *Noturno* e *Matutino/Integral*.
* **Múltiplos Modos de Visualização:**
  * **Grade:** Visão semestral em colunas com cards de matérias.
  * **Histórico:** Resumo temporal do progresso acadêmico.
  * **Sinergia:** Mapeamento de equivalências entre matérias do BICT e das Engenharias específicas.
  * **Dashboard:** Gráficos e estatísticas analíticas de integralização curricular.
  * **Planejar (Simulador de Matrícula):** Planejamento de grade horária para o próximo semestre.
  * **Caminho Crítico (🔑):** Identificação das disciplinas "gargalo" que impactam o tempo de formatura.
* **Privacidade e Portabilidade:** O progresso do aluno pode ser salvo localmente no navegador e exportado/importado através de arquivos `.json`.

---

### 3. 📊 Painel Administrativo — Dashboard
* **URL:** `https://i9web-antonio-grade.om9wri.easypanel.host/admin`
* **Arquivo Fonte:** [`src/app/admin/page.tsx`](file:///c:/Projetos/bict_site/src/app/admin/page.tsx) | [`src/app/admin/layout.tsx`](file:///c:/Projetos/bict_site/src/app/admin/layout.tsx)

![Dashboard Administrativo](screenshots/03_admin_dashboard.png)

#### Funcionalidades da Visão Geral:
* **Cards de Métricas:** Estatísticas rápidas com total de páginas cadastradas, páginas publicadas, itens de menu e usuários ativos.
* **Ações Rápidas:** Acesso direto para criar nova página, publicar notícia ou alterar configurações do site.
* **Últimas Atualizações:** Tabela com histórico recente de páginas e notícias editadas.

---

### 4. 📄 Gerenciador de Páginas Institucionais
* **URL:** `https://i9web-antonio-grade.om9wri.easypanel.host/admin/paginas`
* **Arquivo Fonte:** [`src/app/admin/paginas/page.tsx`](file:///c:/Projetos/bict_site/src/app/admin/paginas/page.tsx)

![Gerenciamento de Páginas](screenshots/04_admin_paginas.png)

#### Funcionalidades:
* Listagem completa de páginas estáticas e institucionais com busca instantânea.
* Indicadores visuais de status (*Publicado* / *Rascunho*).
* Criação de páginas com slugs amigáveis e configuração de metadados SEO.
* Construtor visual de blocos ou editor rico de conteúdo.

---

### 5. 📰 Gerenciador de Notícias e Publicações
* **URL:** `https://i9web-antonio-grade.om9wri.easypanel.host/admin/noticias`
* **Arquivo Fonte:** [`src/app/admin/noticias/page.tsx`](file:///c:/Projetos/bict_site/src/app/admin/noticias/page.tsx)

![Gerenciamento de Notícias](screenshots/05_admin_noticias.png)

#### Funcionalidades:
* Criação e edição de comunicados, avisos e notícias acadêmicas.
* Upload e gestão de imagens de capa.
* Categorização por editorias (*Eventos*, *Editais*, *Acadêmico*, *Geral*).
* Controle de publicação e agendamento.

---

### 6. 🎨 Configurações Gerais & White Label
* **URL:** `https://i9web-antonio-grade.om9wri.easypanel.host/admin/configuracoes`
* **Arquivo Fonte:** [`src/app/admin/configuracoes/page.tsx`](file:///c:/Projetos/bict_site/src/app/admin/configuracoes/page.tsx)

![Configurações CMS White Label](screenshots/06_admin_configuracoes.png)

#### Áreas de Configuração:
* **Identidade Visual & Tema:** Alteração de cores primárias, secundárias, logotipo da instituição e favicon.
* **Cabeçalho e Navegação:** Personalização dos links de menu, botões de ação e hierarquia.
* **Rodapé:** Configuração de textos institucionais, links de direitos autorais e contatos.
* **Landing Page:** Habilitação, ordenação e personalização dos blocos exibidos na página inicial.
* **Redes Sociais & Contatos:** Integração de WhatsApp de atendimento, Instagram, LinkedIn e e-mails institucionais.

---

## 🔒 Credenciais de Acesso Administrativo

* **URL de Login:** `https://i9web-antonio-grade.om9wri.easypanel.host/login`
* **Usuário / E-mail:** `admin@bict.com`
* **Senha:** `admin123`

---

## 👨‍💻 Créditos de Desenvolvimento

* **Desenvolvedor Responsável:** Antonio Marcos Patrício Castro
* **Instituição:** Universidade Federal do Maranhão (UFMA) - Bacharelado Interdisciplinar em Ciência e Tecnologia (BICT)

---

## 📁 Estrutura de Pastas do Projeto

```
bict_site/
├── docs/                      # Documentação técnica e apresentações
│   ├── APRESENTACAO_PROJETO.md# Relatório completo do projeto
│   ├── APRESENTACAO_PROJETO.pdf# Apresentação Executiva em PDF (Horizontal)
│   └── screenshots/           # Capturas de tela do portal e painel
├── prisma/                    # Esquema do banco de dados e migrações
├── src/
│   ├── app/
│   │   ├── (public)/          # Rotas públicas (Home, Notícias, Engenharias, etc.)
│   │   ├── admin/             # Rotas protegidas do CMS
│   │   └── login/             # Portal de autenticação
│   ├── components/            # Componentes reutilizáveis
│   │   ├── grade-computacao/  # Motor do simulador de grade curricular
│   │   └── public/            # Renderizadores da área pública
│   └── lib/                   # Configurações de banco (Prisma), CMS e utilitários
└── package.json
```
