const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const docsDir = path.join(__dirname);
const screenshotsDir = path.join(docsDir, 'screenshots');

function getBase64Image(filename) {
  const filePath = path.join(screenshotsDir, filename);
  if (fs.existsSync(filePath)) {
    const data = fs.readFileSync(filePath);
    return `data:image/png;base64,${data.toString('base64')}`;
  }
  return '';
}

const imgHome = getBase64Image('01_home_publica.png');
const imgGrade = getBase64Image('02_engenharias_grade_curricular.png');
const imgDashboard = getBase64Image('03_admin_dashboard.png');
const imgPaginas = getBase64Image('04_admin_paginas.png');
const imgNoticias = getBase64Image('05_admin_noticias.png');
const imgConfig = getBase64Image('06_admin_configuracoes.png');

const htmlContent = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>BICT UFMA - Apresentação Executiva</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

    @page {
      size: A4 landscape;
      margin: 0;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #1e293b;
      background-color: #f8fafc;
      line-height: 1.4;
      font-size: 12px;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    /* Cada slide ocupa exatamente 1 página A4 landscape (297mm x 210mm) */
    .slide {
      width: 297mm;
      height: 210mm;
      max-height: 210mm;
      padding: 12mm 15mm;
      position: relative;
      background: #ffffff;
      page-break-after: always;
      break-after: page;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }

    /* SLIDE CAPA */
    .slide-cover {
      background: linear-gradient(135deg, #090d16 0%, #0f172a 40%, #1e1b4b 80%, #312e81 100%);
      color: #ffffff;
    }

    .cover-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .cover-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: rgba(56, 189, 248, 0.15);
      border: 1px solid rgba(56, 189, 248, 0.4);
      padding: 6px 14px;
      border-radius: 9999px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #38bdf8;
    }

    .cover-env-tag {
      font-size: 11px;
      color: #94a3b8;
      background: rgba(255, 255, 255, 0.08);
      padding: 5px 12px;
      border-radius: 6px;
      font-family: monospace;
    }

    .cover-hero {
      margin: 12px 0;
    }

    .cover-inst {
      font-size: 13px;
      font-weight: 700;
      color: #94a3b8;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      margin-bottom: 6px;
    }

    .cover-title {
      font-size: 36px;
      font-weight: 800;
      line-height: 1.1;
      color: #f8fafc;
      margin-bottom: 8px;
    }

    .cover-subtitle {
      font-size: 14.5px;
      color: #cbd5e1;
      font-weight: 400;
      max-width: 85%;
      line-height: 1.4;
    }

    .cover-author-box {
      margin-top: 10px;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(56, 189, 248, 0.3);
      padding: 6px 14px;
      border-radius: 8px;
    }

    .cover-author-label {
      font-size: 10.5px;
      color: #38bdf8;
      text-transform: uppercase;
      font-weight: 700;
      letter-spacing: 0.05em;
    }

    .cover-author-name {
      font-size: 13px;
      font-weight: 700;
      color: #ffffff;
    }

    .cover-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      margin: 10px 0;
    }

    .cover-card {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.14);
      padding: 12px 14px;
      border-radius: 10px;
    }

    .cover-card-icon {
      font-size: 22px;
      margin-bottom: 4px;
    }

    .cover-card-title {
      font-size: 12.5px;
      font-weight: 700;
      color: #38bdf8;
      margin-bottom: 2px;
    }

    .cover-card-desc {
      font-size: 10.5px;
      color: #94a3b8;
      line-height: 1.35;
    }

    .cover-bottom {
      border-top: 1px solid rgba(255, 255, 255, 0.15);
      padding-top: 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11px;
      color: #94a3b8;
    }

    /* SLIDE INTERNO PADRÃO */
    .slide-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 2px solid #e2e8f0;
      padding-bottom: 8px;
      margin-bottom: 10px;
    }

    .slide-header-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .slide-category {
      background: #e0f2fe;
      color: #0369a1;
      font-size: 10px;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 4px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .slide-title {
      font-size: 16px;
      font-weight: 800;
      color: #0f172a;
    }

    .slide-header-right {
      font-size: 11px;
      font-weight: 600;
      color: #64748b;
      font-family: monospace;
      background: #f1f5f9;
      padding: 3px 8px;
      border-radius: 4px;
    }

    .slide-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .slide-footer {
      border-top: 1px solid #e2e8f0;
      padding-top: 6px;
      margin-top: 6px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 10px;
      color: #94a3b8;
    }

    .slide-footer strong {
      color: #64748b;
    }

    /* LAYOUTS DE SLIDE WIDESCREEN */
    .two-cols-screen {
      display: grid;
      grid-template-columns: 1.35fr 0.65fr;
      gap: 16px;
      height: 100%;
      align-items: center;
    }

    .two-cols-equal {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      height: 100%;
    }

    .img-frame {
      width: 100%;
      border-radius: 8px;
      overflow: hidden;
      border: 1px solid #cbd5e1;
      box-shadow: 0 4px 14px rgba(15, 23, 42, 0.09);
      background: #f8fafc;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .img-frame img {
      width: 100%;
      height: auto;
      max-height: 140mm;
      object-fit: contain;
      display: block;
    }

    .info-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 10px 12px;
      margin-bottom: 8px;
    }

    .info-card:last-child {
      margin-bottom: 0;
    }

    .info-card-title {
      font-size: 12px;
      font-weight: 700;
      color: #0f172a;
      margin-bottom: 5px;
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .bullet-list {
      list-style: none;
      padding-left: 0;
    }

    .bullet-list li {
      position: relative;
      padding-left: 13px;
      margin-bottom: 4px;
      font-size: 11px;
      color: #334155;
      line-height: 1.3;
    }

    .bullet-list li:last-child {
      margin-bottom: 0;
    }

    .bullet-list li::before {
      content: "•";
      position: absolute;
      left: 2px;
      color: #0284c7;
      font-weight: bold;
      font-size: 13px;
    }

    /* TABELAS */
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 10.5px;
    }

    table th {
      background-color: #f1f5f9;
      color: #334155;
      font-weight: 700;
      text-align: left;
      padding: 5px 8px;
      border: 1px solid #cbd5e1;
    }

    table td {
      padding: 5px 8px;
      border: 1px solid #e2e8f0;
      color: #475569;
    }

    table tr:nth-child(even) {
      background-color: #f8fafc;
    }

    .creds-callout {
      background: #eff6ff;
      border-left: 4px solid #3b82f6;
      padding: 8px 12px;
      border-radius: 0 6px 6px 0;
      font-size: 10.5px;
      margin-top: 8px;
    }
  </style>
</head>
<body>

  <!-- SLIDE 1: CAPA -->
  <div class="slide slide-cover">
    <div class="cover-top">
      <div class="cover-badge">🚀 Apresentação Executiva do Projeto</div>
      <div class="cover-env-tag">https://i9web-antonio-grade.om9wri.easypanel.host</div>
    </div>

    <div class="cover-hero">
      <div class="cover-inst">Universidade Federal do Maranhão — UFMA</div>
      <h1 class="cover-title">BICT Digital & Grade Interativa</h1>
      <div class="cover-subtitle">Plataforma Web Integrada: Portal Institucional, CMS White Label & Simulador de Matriz Curricular para as 5 Engenharias</div>
      
      <div class="cover-author-box">
        <span class="cover-author-label">Desenvolvedor:</span>
        <span class="cover-author-name">Antonio Marcos Patrício Castro</span>
      </div>
    </div>

    <div class="cover-grid">
      <div class="cover-card">
        <div class="cover-card-icon">🏛️</div>
        <div class="cover-card-title">Portal Institucional</div>
        <div class="cover-card-desc">Comunicação ágil de notícias, editais, resoluções e estrutura acadêmica com Dark Mode.</div>
      </div>
      <div class="cover-card">
        <div class="cover-card-icon">💻</div>
        <div class="cover-card-title">Simulador de Grade</div>
        <div class="cover-card-desc">Planejamento das 5 Engenharias com horas, pré-requisitos, gargalos e simulação de matrícula.</div>
      </div>
      <div class="cover-card">
        <div class="cover-card-icon">⚙️</div>
        <div class="cover-card-title">CMS White Label</div>
        <div class="cover-card-desc">Gestão completa de temas, cores, menus, páginas e notícias sem alterar código.</div>
      </div>
    </div>

    <div class="cover-bottom">
      <div><strong>Autor & Desenvolvedor:</strong> Antonio Marcos Patrício Castro</div>
      <div><strong>Data:</strong> Setembro / 2026</div>
    </div>
  </div>

  <!-- SLIDE 2: ARQUITETURA & CURSOS -->
  <div class="slide">
    <div class="slide-header">
      <div class="slide-header-left">
        <span class="slide-category">Arquitetura</span>
        <h2 class="slide-title">Stack Tecnológica & As 5 Ênfases de Engenharia</h2>
      </div>
      <div class="slide-header-right">Visão Geral da Plataforma</div>
    </div>

    <div class="slide-content">
      <div class="two-cols-equal">
        <!-- Coluna 1: Stack -->
        <div>
          <div class="info-card">
            <div class="info-card-title">🛠️ Stack & Infraestrutura</div>
            <table>
              <thead>
                <tr>
                  <th>Camada</th>
                  <th>Tecnologia</th>
                  <th>Papel</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Frontend</strong></td>
                  <td>Next.js (App Router) + React</td>
                  <td>SSR de alta performance e interface dinâmica.</td>
                </tr>
                <tr>
                  <td><strong>Linguagem</strong></td>
                  <td>TypeScript</td>
                  <td>Segurança de tipos nos dados curriculares.</td>
                </tr>
                <tr>
                  <td><strong>Estilização</strong></td>
                  <td>Tailwind CSS + Radix UI</td>
                  <td>Design responsivo com suporte a Dark Mode.</td>
                </tr>
                <tr>
                  <td><strong>Database</strong></td>
                  <td>Prisma ORM + SQLite/Postgres</td>
                  <td>Modelo relacional para páginas, notícias e menus.</td>
                </tr>
                <tr>
                  <td><strong>Deploy</strong></td>
                  <td>Docker + Easypanel</td>
                  <td>Containerização e deploy contínuo.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="creds-callout">
            <strong>🔐 Acesso Administrativo de Homologação:</strong><br>
            <strong>URL:</strong> /login &nbsp;|&nbsp; <strong>Login:</strong> admin@bict.com &nbsp;|&nbsp; <strong>Senha:</strong> admin123
          </div>
        </div>

        <!-- Coluna 2: Cursos -->
        <div>
          <div class="info-card">
            <div class="info-card-title">🎓 Ênfases Integradas ao Simulador</div>
            <table>
              <thead>
                <tr>
                  <th>Curso</th>
                  <th>Cód.</th>
                  <th>Sem.</th>
                  <th>Carga Horária</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Eng. de Computação</strong></td>
                  <td>NT4</td>
                  <td>11</td>
                  <td>3.940 horas</td>
                </tr>
                <tr>
                  <td><strong>Eng. Civil</strong></td>
                  <td>NT1</td>
                  <td>10</td>
                  <td>4.690 horas</td>
                </tr>
                <tr>
                  <td><strong>Eng. Mecânica</strong></td>
                  <td>NT2</td>
                  <td>10</td>
                  <td>5.150 horas</td>
                </tr>
                <tr>
                  <td><strong>Eng. Ambiental e Sanitária</strong></td>
                  <td>NT3</td>
                  <td>10</td>
                  <td>6.810 horas</td>
                </tr>
                <tr>
                  <td><strong>Eng. Aeroespacial</strong></td>
                  <td>NT5</td>
                  <td>10</td>
                  <td>5.050 horas</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="info-card">
            <div class="info-card-title">✨ Destaques do Projeto</div>
            <ul class="bullet-list">
              <li><strong>Zero Instalação:</strong> O aluno planeja sua formação diretamente pelo navegador.</li>
              <li><strong>Privacidade:</strong> O progresso do aluno é mantido em JSON local sem exigir cadastro prévio.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="slide-footer">
      <div>BICT Digital — Autor: <strong>Antonio Marcos Patrício Castro</strong></div>
      <div>Página 2 de 8</div>
    </div>
  </div>

  <!-- SLIDE 3: HOME PÚBLICA -->
  <div class="slide">
    <div class="slide-header">
      <div class="slide-header-left">
        <span class="slide-category">Portal Público</span>
        <h2 class="slide-title">1. Página Inicial / Landing Page Institucional</h2>
      </div>
      <div class="slide-header-right">URL: /</div>
    </div>

    <div class="slide-content">
      <div class="two-cols-screen">
        <div class="img-frame">
          <img src="${imgHome}" alt="Página Inicial do Portal BICT em Alta Resolução">
        </div>
        <div>
          <div class="info-card">
            <div class="info-card-title">📌 Destaques da Interface</div>
            <ul class="bullet-list">
              <li><strong>Header Institucional:</strong> Navegação ágil, campo de busca global e alternador Dark Mode.</li>
              <li><strong>Banner Hero de Impacto:</strong> Mensagem institucional com botões diretos para os cursos e simulação.</li>
              <li><strong>Grid de Indicadores:</strong> Estatísticas do curso (ingressantes, ênfases, nota MEC).</li>
              <li><strong>Feed de Notícias:</strong> Comunicados e avisos com categorização e imagens de destaque.</li>
              <li><strong>Rodapé Institucional:</strong> Contatos da coordenação, redes sociais e links rápidos.</li>
            </ul>
          </div>

          <div class="info-card">
            <div class="info-card-title">🎯 Objetivo</div>
            <p style="font-size: 11px; color: #475569;">Centralizar a comunicação oficial do BICT com a comunidade acadêmica de forma moderna e responsiva.</p>
          </div>
        </div>
      </div>
    </div>

    <div class="slide-footer">
      <div>BICT Digital — Autor: <strong>Antonio Marcos Patrício Castro</strong></div>
      <div>Página 3 de 8</div>
    </div>
  </div>

  <!-- SLIDE 4: SIMULADOR DE GRADE -->
  <div class="slide">
    <div class="slide-header">
      <div class="slide-header-left">
        <span class="slide-category" style="background:#e0e7ff; color:#4338ca;">Interatividade</span>
        <h2 class="slide-title">2. Simulador de Grade Curricular das Engenharias</h2>
      </div>
      <div class="slide-header-right">URL: /engenharias</div>
    </div>

    <div class="slide-content">
      <div class="two-cols-screen">
        <div class="img-frame">
          <img src="${imgGrade}" alt="Simulador de Grade Curricular das Engenharias em Alta Resolução">
        </div>
        <div>
          <div class="info-card">
            <div class="info-card-title">⚡ Funcionalidades do Motor</div>
            <ul class="bullet-list">
              <li><strong>Cálculo Automático:</strong> % Concluído, horas acumuladas e estimativa de formatura.</li>
              <li><strong>Grafo de Pré-Requisitos:</strong> Realce visual de dependências entre disciplinas.</li>
              <li><strong>6 Modos de Visualização:</strong>
                <br>• <strong>Grade:</strong> Visão semestral em colunas.
                <br>• <strong>Histórico:</strong> Linha do tempo acadêmica.
                <br>• <strong>Sinergia:</strong> BICT vs Engenharias.
                <br>• <strong>Dashboard:</strong> Integralização de horas.
                <br>• <strong>Planejar:</strong> Simulador de matrícula.
                <br>• <strong>Caminho Crítico (🔑):</strong> Gargalos do curso.
              </li>
              <li><strong>Portabilidade:</strong> Exportação/importação do histórico em JSON local.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="slide-footer">
      <div>BICT Digital — Autor: <strong>Antonio Marcos Patrício Castro</strong></div>
      <div>Página 4 de 8</div>
    </div>
  </div>

  <!-- SLIDE 5: ADMIN DASHBOARD -->
  <div class="slide">
    <div class="slide-header">
      <div class="slide-header-left">
        <span class="slide-category" style="background:#d1fae5; color:#065f46;">CMS Admin</span>
        <h2 class="slide-title">3. Painel Administrativo — Dashboard de Controle</h2>
      </div>
      <div class="slide-header-right">URL: /admin</div>
    </div>

    <div class="slide-content">
      <div class="two-cols-screen">
        <div class="img-frame">
          <img src="${imgDashboard}" alt="Dashboard do Painel de Controle">
        </div>
        <div>
          <div class="info-card">
            <div class="info-card-title">📊 Visão Geral da Gestão</div>
            <ul class="bullet-list">
              <li><strong>Métricas em Tempo Real:</strong> Total de páginas, publicações, itens de menu e contas.</li>
              <li><strong>Ações Rápidas:</strong> Atalhos para publicar comunicados ou editar o tema.</li>
              <li><strong>Feed de Atualizações:</strong> Histórico recente de edições no portal.</li>
              <li><strong>Segurança:</strong> Autenticação de sessão e proteção de rotas restritas.</li>
            </ul>
          </div>

          <div class="info-card">
            <div class="info-card-title">👥 Público-Alvo</div>
            <p style="font-size: 11px; color: #475569;">Coordenação do curso e secretaria acadêmica para atualização diária e autônoma.</p>
          </div>
        </div>
      </div>
    </div>

    <div class="slide-footer">
      <div>BICT Digital — Autor: <strong>Antonio Marcos Patrício Castro</strong></div>
      <div>Página 5 de 8</div>
    </div>
  </div>

  <!-- SLIDE 6: ADMIN PÁGINAS -->
  <div class="slide">
    <div class="slide-header">
      <div class="slide-header-left">
        <span class="slide-category" style="background:#d1fae5; color:#065f46;">CMS Admin</span>
        <h2 class="slide-title">4. Gerenciamento de Páginas Institucionais</h2>
      </div>
      <div class="slide-header-right">URL: /admin/paginas</div>
    </div>

    <div class="slide-content">
      <div class="two-cols-screen">
        <div class="img-frame">
          <img src="${imgPaginas}" alt="Gerenciador de Páginas do CMS">
        </div>
        <div>
          <div class="info-card">
            <div class="info-card-title">📄 Gestão Modular de Páginas</div>
            <ul class="bullet-list">
              <li><strong>Controle de Status:</strong> Publicação instantânea (<em>Publicado</em> / <em>Rascunho</em>).</li>
              <li><strong>URLs Amigáveis:</strong> Slugs personalizados (ex: <code>/paginas/resolucoes</code>).</li>
              <li><strong>Construtor Visual:</strong> Composição de seções e blocos modulares.</li>
              <li><strong>Filtro Dinâmico:</strong> Busca instantânea no painel.</li>
            </ul>
          </div>

          <div class="info-card">
            <div class="info-card-title">💡 Aplicações</div>
            <p style="font-size: 11px; color: #475569;">Páginas do Colegiado, Regulamentos de TCC, Horários e Estágios.</p>
          </div>
        </div>
      </div>
    </div>

    <div class="slide-footer">
      <div>BICT Digital — Autor: <strong>Antonio Marcos Patrício Castro</strong></div>
      <div>Página 6 de 8</div>
    </div>
  </div>

  <!-- SLIDE 7: ADMIN NOTÍCIAS & CONFIGURAÇÕES -->
  <div class="slide">
    <div class="slide-header">
      <div class="slide-header-left">
        <span class="slide-category" style="background:#fef3c7; color:#92400e;">White Label</span>
        <h2 class="slide-title">5. Notícias & Configurações White Label</h2>
      </div>
      <div class="slide-header-right">URLs: /admin/noticias & /admin/configuracoes</div>
    </div>

    <div class="slide-content">
      <div class="two-cols-equal">
        <div>
          <div class="img-frame" style="max-height: 60mm; margin-bottom: 8px;">
            <img src="${imgNoticias}" style="max-height: 60mm;" alt="Gerenciador de Notícias">
          </div>
          <div class="info-card">
            <div class="info-card-title">📰 Gestão de Notícias & Avisos</div>
            <ul class="bullet-list">
              <li>Criação de comunicados com imagem de capa.</li>
              <li>Editorias dinâmicas: <em>Eventos</em>, <em>Editais</em>, <em>Geral</em>.</li>
              <li>Controle de publicação na página inicial.</li>
            </ul>
          </div>
        </div>

        <div>
          <div class="img-frame" style="max-height: 60mm; margin-bottom: 8px;">
            <img src="${imgConfig}" style="max-height: 60mm;" alt="Configurações White Label">
          </div>
          <div class="info-card">
            <div class="info-card-title">🎨 Customização White Label</div>
            <ul class="bullet-list">
              <li>Cores primárias, secundárias, logotipo e favicon.</li>
              <li>Editor de menus superiores e rodapé.</li>
              <li>Integração de WhatsApp de atendimento e redes sociais.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="slide-footer">
      <div>BICT Digital — Autor: <strong>Antonio Marcos Patrício Castro</strong></div>
      <div>Página 7 de 8</div>
    </div>
  </div>

  <!-- SLIDE 8: CONCLUSÃO & RESULTADOS -->
  <div class="slide">
    <div class="slide-header">
      <div class="slide-header-left">
        <span class="slide-category">Conclusão</span>
        <h2 class="slide-title">6. Benefícios, Impacto Acadêmico & Conclusão</h2>
      </div>
      <div class="slide-header-right">Resultados Esperados</div>
    </div>

    <div class="slide-content">
      <div class="two-cols-equal">
        <div class="info-card" style="height: 100%; display: flex; flex-direction: column; justify-content: space-around;">
          <div class="info-card-title">🎓 Impacto para o Corpo Discente</div>
          <ul class="bullet-list">
            <li><strong>Planejamento Estratégico:</strong> Eliminação de dúvidas na matrícula com identificação clara de pré-requisitos e gargalos.</li>
            <li><strong>Visão Clara de Transição:</strong> Mapeamento do aproveitamento do 1º Ciclo (BICT) para as 5 Engenharias.</li>
            <li><strong>Acesso Unificado:</strong> Editais, resoluções e avisos reunidos em um único canal oficial.</li>
          </ul>
        </div>

        <div class="info-card" style="height: 100%; display: flex; flex-direction: column; justify-content: space-around;">
          <div class="info-card-title">🏛️ Impacto para a Coordenação & Gestão</div>
          <ul class="bullet-list">
            <li><strong>Autonomia Total de Edição:</strong> Publicação imediata de comunicados e páginas sem depender de equipe de TI.</li>
            <li><strong>Identidade White Label:</strong> Padronização visual fiel às diretrizes institucionais da UFMA.</li>
            <li><strong>Mitigação de Evasão/Retenção:</strong> Ferramenta preventiva de orientação de fluxo curricular.</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="slide-footer">
      <div>BICT Digital — Autor: <strong>Antonio Marcos Patrício Castro</strong></div>
      <div>Página 8 de 8</div>
    </div>
  </div>

</body>
</html>
`;

const htmlFilePath = path.join(docsDir, 'APRESENTACAO_PROJETO.html');
fs.writeFileSync(htmlFilePath, htmlContent, 'utf-8');
console.log('HTML com autor gerado em:', htmlFilePath);

const pdfFilePath = path.join(docsDir, 'APRESENTACAO_PROJETO.pdf');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

let browserExe = fs.existsSync(edgePath) ? edgePath : (fs.existsSync(chromePath) ? chromePath : null);

try {
  const cmd = `"${browserExe}" --headless --disable-gpu --run-all-compositor-stages-before-draw --no-pdf-header-footer --print-to-pdf="${pdfFilePath}" "${htmlFilePath}"`;
  execSync(cmd, { stdio: 'inherit' });
  console.log('PDF gerado com sucesso com autor em:', pdfFilePath);
} catch (err) {
  console.error('Erro ao gerar PDF:', err);
  process.exit(1);
}
