<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Morador Conectado</title>
  <link rel="stylesheet" href="style.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
</head>
<body>

<section class="login-screen" id="loginScreen">

    <div class="login-card">

        <div class="login-logo">
            <span>⌂</span>
            <h1>Morador <strong>Conectado</strong></h1>
        </div>

        <p class="login-subtitle">
            Bem-vindo ao seu condomínio!
        </p>

        <h2>Faça seu login</h2>

        <p class="login-description">
            Entre para acessar a comunidade.
        </p>

        <div class="login-input">
          <label for="userType">Tipo de acesso</label>
          <select id="userType" required>
            <option value="morador">Morador</option>
            <option value="admin">Administrador</option>
          </select>
        </div>

        <form id="loginForm">

            <div class="login-input">
                <label for="email">E-mail</label>
                <input
                    type="email"
                    id="email"
                    placeholder="Digite seu e-mail"
                    required
                >
            </div>

            <div class="login-input">
                <label for="password">Senha</label>
                <input
                    type="password"
                    id="password"
                    placeholder="Digite sua senha"
                    required
                >
            </div>

            <div class="login-options">
                <label>
                    <input type="checkbox" id="remember">
                    Lembrar de mim
                </label>

                <a href="#" id="forgotPassword">
                    Esqueceu a senha?
                </a>
            </div>

            <button type="submit" class="login-button">
                Entrar →
            </button>

        </form>

        <div class="login-footer">
            <span>🛡️</span>
            Ambiente de convivência e informação.
        </div>

    </div>

    <div class="login-decoration">
        <h2>Mais informação.<br>
        Mais segurança.<br>
        Mais conexão.</h2>

        <p>
            Tecnologia a favor das pessoas!
        </p>
    </div>

</section>
<div id="appContent" class="hidden">
  <aside class="sidebar">
    <a class="brand" href="#" data-page="inicio">
      <img src="img/inicio.png" class="brand-icon">
      <span>Morador <strong>Conectado</strong></span>
    </a>
    
    <button class="nav-link" data-page="grupos">
      <img src="img/grupo.png" class="intr" id="meus grupos"> Meus grupos
    </button>
    
    <button class="nav-link" data-page="perfil">
      <img src="img/grupo.png" class="intr" id="meu-perfil"> Meu perfil
    </button>
    
    <button class="nav-link admin-only hidden" data-page="admin">
      <span>⚙️</span> Gerenciar condomínio
    </button>

    <nav class="menu">
      <button class="nav-link active" data-page="inicio"><span>⌂</span> Início</button>

      <button class="nav-link" data-page="avisos"><img src="img/Aviso.png"> Avisos</button>

      <button class="nav-link" data-page="seguranca"><img src="img/seguranca.png"> Segurança digital</button>

      <button class="nav-link" data-page="chat"><img src="img/chat.png"> Chat da comunidade</button>

      <button class="nav-link" data-page="materiais"><img src="img/Educ.png"> Materiais educativos</button>

      <button class="nav-link" data-page="contatos"><img src="img/cont.png"> Contatos úteis</button>

    </nav>

    <div class="sidebar-bottom">
      <img src="img/inicio2.png" class="mini-building">
      <p>Informação, segurança e boa convivência para uma comunidade melhor!</p>
    </div>
  </aside>

  <main class="main">
    <header class="topbar">
      <div class="condo"><img src="img/localizacao.png"> Condomínio Residencial 
        <b>Village Damha II</b></div>
      <div class="top-actions">
        <button class="icon-button" id="notificationButton" aria-label="Notificações">♧<i></i></button>
        <div class="user-avatar">AG</div>
        <span class="user-name">Olá, Amanda!</span>
      </div>
    </header>

    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow">SEU CONDOMÍNIO, MAIS CONECTADO</span>
        <h1>Morador <em>Conectado</em></h1>
        <p>Tecnologia a favor da sua segurança<br>e qualidade de vida.</p>
        <button class="btn btn-yellow" data-go="projeto">
          Conheça o projeto <span>→</span>
        </button>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="sun"></div>
        <div class="building building-one"></div>
        <div class="building building-two"></div>
        <div class="building building-three"></div>
      </div>
    </section>

    <section class="page-section" id="page-inicio">
      <footer>Morador Conectado · Tecnologia a favor das pessoas.</footer>

      <div class="section-heading">
        <span></span><h2>Acesso rápido</h2>
      </div>
      
      <div class="quick-grid">
        <button class="quick-card" data-go="avisos">
          <img src="img/Aviso2.png" i>
          <b>Avisos</b>
          <small>Comunicados do condomínio</small>
        </button>

        <button class="quick-card" data-go="seguranca">
          <img src="img/seguranca2.png">
          <b>Segurança digital</b>
          <small>Dicas e orientações</small>
        </button>

        <button class="quick-card" data-go="chat">
          <img src="img/chat2.png">
          <b>Chat</b>
          <small>Converse com vizinhos</small>
        </button>

        <button class="quick-card" data-go="materiais">
          <img src="img/Educ2.png">
          <b>Materiais educativos</b>
          <small>Cartilhas e tutoriais</small>
        </button>

        <button class="quick-card" data-go="contatos">
          <img src="img/cont2.png">
          <b>Contatos úteis</b>
          <small>Administração e serviços</small>
        </button>

      </div>

      <div class="dashboard-grid">
        <section class="panel notices-panel">
          <div class="panel-title">
            <h2>Últimos comunicados</h2>
            <button class="text-button" data-go="avisos">Ver todos →</button>
          </div>
          <div id="latestNotices"></div>
        </section>

        <section class="panel safety-panel">
          <div class="panel-title"><img src="img/seguranca2.png">
            <h2> Dica de segurança</h2>
          </div>
          <div class="safety-content">
            <div>
              <h3>Cuidado com golpes!</h3>
              <p>Desconfie de mensagens que pedem informações pessoais, pagamentos urgentes ou cliques em links suspeitos.</p>
              <button class="btn btn-yellow" data-go="seguranca">Ver orientações →</button>
            </div>
            <div class="shield-illustration">
              <img src="img/seguranca2.png">
            </div>
          </div>
        </section>
      </div>

      <section class="panel community-panel">
        <div class="panel-title">

          <div>
            <h2>💬 Chat da comunidade</h2>
            <p>Participe dos grupos e fique por dentro do que acontece no condomínio.</p>
          </div>

          <button class="text-button" data-go="chat">Acessar chat →</button>

        </div>

        <div class="group-grid">
          <button class="group-card" data-go="chat">
            <img src="img/grupo.png" class="group-icon">
            <b>Grupo geral</b>
            <small>Converse com todos os moradores</small>
            <i>● Ativo</i>
          </button>

          <button class="group-card" data-go="chat">
            <span class="group-icon yellow-bg">📣</span>
            <b>Classificados</b>
            <small>Compre, venda e indique serviços</small>
            <i>● Ativo</i>
          </button>

          <button class="group-card" data-go="chat">
            <span class="group-icon green-bg">🏢</span>
            <b>Bloco A</b>
            <small>Conversa dos moradores do bloco A</small>
            <i>● Ativo</i>
          </button>

          <button class="group-card" data-go="chat">
            <span class="group-icon purple-bg">🏢</span>
            <b>Bloco B</b>
            <small>Conversa dos moradores do bloco B</small>
            <i>● Ativo</i>
          </button>
        </div>
      </section>
    </section>

    <!-- PÁGINA: CONHEÇA O PROJETO -->
<section class="page-section hidden" id="page-projeto">

    <div class="page-intro">
        <span class="eyebrow">TECNOLOGIA A FAVOR DAS PESSOAS</span>
        <h1>Conheça o Morador Conectado</h1>
        <p>Informação, segurança digital e tecnologia para melhorar a vida em comunidade.</p>
    </div>

    <!-- APRESENTAÇÃO -->
    <div class="panel project-about">
        <h2>🏡 Sobre o projeto</h2>

        <p>
            O Morador Conectado é uma iniciativa desenvolvida para aproximar
            a tecnologia do cotidiano dos moradores de condomínios residenciais.
            A proposta é facilitar o acesso às informações, incentivar uma
            comunicação mais confiável e promover o uso consciente da tecnologia.
        </p>

        <p>
            O projeto surgiu a partir da percepção de que muitas atividades
            do condomínio, como o recebimento de avisos, a autorização de
            visitantes e o pagamento de taxas, dependem de recursos digitais.
            Por isso, é importante que os moradores saibam utilizar esses
            recursos e reconhecer possíveis tentativas de golpe.
        </p>
    </div>

    <!-- PROBLEMA IDENTIFICADO -->
    <div class="panel">
        <h2>🔎 Por que o projeto foi criado?</h2>

        <p>
            A comunicação entre moradores e administração acontece cada vez
            mais por aplicativos, mensagens e plataformas digitais. Apesar
            da praticidade, esse cenário também exige atenção com mensagens
            falsas, boletos adulterados, links suspeitos e tentativas de
            roubo de informações.
        </p>

        <p>
            Além disso, a dificuldade de acessar canais oficiais pode fazer
            com que moradores deixem de receber comunicados importantes ou
            desconfiem de informações verdadeiras.
        </p>

        <div class="warning-box">
            <b>Nosso propósito:</b> ajudar os moradores a utilizar a tecnologia
            com mais confiança, informação e segurança.
        </div>
    </div>

    <!-- OBJETIVOS -->
    <div class="panel">
        <h2>🎯 Objetivos do projeto</h2>

        <div class="project-objectives">
            <div>
                <span>🛡️</span>
                <h3>Segurança digital</h3>
                <p>Orientar sobre golpes digitais e boas práticas para proteger informações pessoais.</p>
            </div>

            <div>
                <span>📢</span>
                <h3>Comunicação</h3>
                <p>Facilitar o acesso aos comunicados e incentivar o reconhecimento dos canais oficiais.</p>
            </div>

            <div>
                <span>📚</span>
                <h3>Educação tecnológica</h3>
                <p>Disponibilizar materiais educativos com linguagem simples e acessível.</p>
            </div>

            <div>
                <span>🤝</span>
                <h3>Convivência</h3>
                <p>Incentivar a participação, o respeito e a colaboração entre os moradores.</p>
            </div>
        </div>
    </div>

    <!-- FUNCIONALIDADES -->
    <div class="panel">
        <h2>💻 O que você encontra no Morador Conectado?</h2>

        <div class="project-features">

            <div>
                <span>📢</span>
                <h3>Avisos</h3>
                <p>Espaço para consultar comunicados e informações do condomínio.</p>
            </div>

            <div>
                <span>🛡️</span>
                <h3>Segurança digital</h3>
                <p>Orientações para reconhecer mensagens falsas, boletos falsificados e links suspeitos.</p>
            </div>

            <div>
                <span>💬</span>
                <h3>Chat da comunidade</h3>
                <p>Espaço de conversa e interação entre os moradores.</p>
            </div>

            <div>
                <span>📚</span>
                <h3>Materiais educativos</h3>
                <p>Conteúdos para aprender mais sobre tecnologia e segurança na internet.</p>
            </div>

            <div>
                <span>👥</span>
                <h3>Grupos</h3>
                <p>Organização dos moradores em grupos de convivência.</p>
            </div>

            <div>
                <span>☎️</span>
                <h3>Contatos úteis</h3>
                <p>Área para consultar os canais de atendimento do condomínio.</p>
            </div>

        </div>
    </div>

    <!-- PÚBLICO E FINALIDADE -->
    <div class="panel">
        <h2>🏘️ Para quem é o projeto?</h2>

        <p>
            O Morador Conectado foi pensado para moradores de condomínios
            residenciais, considerando diferentes níveis de familiaridade
            com celulares, aplicativos e ferramentas digitais.
        </p>

        <p>
            A intenção é oferecer informações claras e recursos simples,
            contribuindo para uma comunidade mais participativa, informada
            e preparada para utilizar a tecnologia no dia a dia.
        </p>
    </div>

    <!-- IDENTIFICAÇÃO -->
    <div class="project-footer">
        <h2>Uma comunidade mais conectada começa com informação.</h2>
        <p>
            Projeto desenvolvido no curso de Ciência da Computação da
            Universidade Paulista (UNIP), como parte das Atividades de
            Extensão II.
        </p>
        <p><b>Projeto:</b> Tecnologia para o Cotidiano: Soluções Digitais para Problemas Reais.</p>

        <button class="btn btn-blue" data-go="inicio">
            ← Voltar ao início
        </button>
    </div>

</section>

    <section class="page-section hidden" id="page-avisos">
      <div class="page-intro">
        <span class="eyebrow">COMUNICAÇÃO OFICIAL</span>
        <h1>Avisos do condomínio</h1>
        <p>Acompanhe comunicados publicados pela administração.</p>
      </div>

      <section class="panel">

        <div class="panel-title">
          <h2>Comunicados recentes</h2>
          <span class="official-label">✓ Publicações oficiais</span>
        </div>

        <div id="allNotices"></div>
      </section>

    </section>

    <section class="page-section hidden" id="page-seguranca">
      
      <div class="page-intro">
        <span class="eyebrow">PROTEJA SUAS INFORMAÇÕES</span>
        <h1>Segurança digital</h1>
        <p>Aprenda a reconhecer situações suspeitas e proteger seus dados.</p>
      </div>

      <div class="learning-grid">
        
        <button class="sgdigital" id="mensagens-falsas">
          <span>✉️</span>
          <h3>Mensagens falsas</h3>
          <p>Confira o remetente e desconfie de pedidos inesperados, mesmo quando parecem vir de conhecidos.</p>
        </button>

        <button class="sgdigital" id="boletos-falsificados">
          <span>🧾</span>
          <h3>Boletos falsificados</h3>
          <p>Antes de pagar, confira os dados do beneficiário e confirme a cobrança pelos canais oficiais.</p>
        </button>

        <button class="sgdigital" id="links-suspeitos">
          <span>🔗</span>
          <h3>Links suspeitos</h3>
          <p>Evite abrir links desconhecidos. Procure o site oficial digitando o endereço no navegador.</p>
        </button>

        <button class="sgdigital" id="protecao-contas">
          <img src="img/contas.png">
          <h3>Proteção de contas</h3>
          <p>Use senhas fortes e ative a verificação em duas etapas sempre que possível.</p>
        </button>
      </div>

      <div class="warning-box">
        <b>Uma regra importante:</b> nunca compartilhe códigos de verificação recebidos por SMS ou aplicativos de mensagem.
      </div>

    </section>
    
    <section class="page-section hidden" id="page-mensagens-falsas">

      <div class="page-intro">
        <span class="eyebrow">SEGURANÇA DIGITAL</span>
        <h1>Mensagens falsas</h1>
        <p>Aprenda a identificar mensagens utilizadas em tentativas de golpe.</p>
      </div>
      
      <div class="panel">
        <h2>Como identificar mensagens falsas?</h2>
        <p>Golpistas podem enviar mensagens por WhatsApp, SMS, e-mail e redes sociais, fingindo ser empresas, bancos, lojas ou até pessoas conhecidas.</p>

        <h3>Fique atento a estes sinais:</h3>
        <ul>
            <li>Mensagens que dizem que sua conta será bloqueada se você não agir imediatamente.</li>
            <li>Ofertas com descontos ou prêmios muito acima do normal.</li>
            <li>Pedidos inesperados de dinheiro ou informações pessoais.</li>
            <li>Mensagens com erros de escrita ou remetentes desconhecidos.</li>
            <li>Solicitações de códigos de verificação ou senhas.</li>
        </ul>

        <h3>Como se proteger?</h3>
        <ul>
            <li>Confirme a informação diretamente com a pessoa ou empresa por outro canal.</li>
            <li>Não compartilhe senhas nem códigos recebidos por SMS ou aplicativos.</li>
            <li>Não faça pagamentos apenas porque recebeu uma mensagem urgente.</li>
            <li>Bloqueie e denuncie contatos suspeitos.</li>
        </ul>

        <div class="warning-box">
            <b>Dica importante:</b> mesmo que a mensagem pareça vir de alguém conhecido, confirme o pedido antes de tomar qualquer atitude.
        </div>

        <button class="btn btn-blue" data-go="seguranca">← Voltar para Segurança Digital</button>

      </div>

    </section>
    
    <section class="page-section hidden" id="page-boletos-falsificados">

      <div class="page-intro">
        <span class="eyebrow">SEGURANÇA DIGITAL</span>
        <h1>Boletos falsificados</h1>
        <p>Saiba como conferir uma cobrança antes de realizar o pagamento.</p>
      </div>

      <div class="panel">
        <h2>Como reconhecer um boleto falso?</h2>
        <p>Boletos falsificados podem imitar cobranças verdadeiras, como contas de consumo, compras e taxas de condomínio.</p>

        <h3>O que você deve conferir?</h3>
        <ul>
            <li>Nome e CPF ou CNPJ do beneficiário.</li>
            <li>Valor e data de vencimento.</li>
            <li>Se a cobrança corresponde a algo que você realmente contratou.</li>
            <li>Se os dados apresentados na tela do banco correspondem aos dados do boleto.</li>
        </ul>

        <h3>Como se proteger?</h3>
        <ul>
            <li>Solicite boletos diretamente pelos canais oficiais da empresa ou administração.</li>
            <li>Antes de confirmar o pagamento, confira os dados do beneficiário no aplicativo do banco.</li>
            <li>Desconfie de cobranças inesperadas e pedidos de pagamento urgente.</li>
            <li>Em caso de dúvida, entre em contato com a empresa por um telefone ou canal que você já conhece.</li>
        </ul>

        <div class="warning-box">
            <b>Atenção:</b> não realize o pagamento se o nome do beneficiário ou os dados da cobrança estiverem diferentes do esperado.
        </div>

        <button class="btn btn-blue" data-go="seguranca">← Voltar para Segurança Digital</button>
      </div>

    </section>


    <section class="page-section hidden" id="page-links-suspeitos">

      <div class="page-intro">
        <span class="eyebrow">SEGURANÇA DIGITAL</span>
        <h1>Links suspeitos</h1>
        <p>Aprenda a reconhecer links que podem levar a páginas falsas.</p>
      </div>

      <div class="panel">
        <h2>Por que ter cuidado com links?</h2>
        <p>Alguns links levam a páginas falsas criadas para imitar sites conhecidos e tentar obter senhas, dados bancários ou informações pessoais.</p>

        <h3>Sinais de alerta:</h3>
        <ul>
            <li>Endereços com nomes estranhos ou erros de escrita.</li>
            <li>Links encurtados enviados por pessoas desconhecidas.</li>
            <li>Mensagens que prometem prêmios ou descontos mediante um clique.</li>
            <li>Páginas que pedem informações pessoais sem uma justificativa clara.</li>
        </ul>

        <h3>Como se proteger?</h3>
        <ul>
            <li>Evite clicar em links recebidos de remetentes desconhecidos.</li>
            <li>Digite o endereço oficial da empresa diretamente no navegador.</li>
            <li>Confira o endereço do site antes de informar qualquer dado.</li>
            <li>Mantenha o navegador e os aplicativos atualizados.</li>
            <li>Se uma página parecer suspeita, feche-a sem preencher seus dados.</li>
        </ul>

        <div class="warning-box">
            <b>Lembre-se:</b> o cadeado e o HTTPS indicam uma conexão criptografada, mas não garantem, sozinhos, que o site seja confiável.
        </div>

        <button class="btn btn-blue" data-go="seguranca">← Voltar para Segurança Digital</button>
      </div>
    </section>
    
    <section class="page-section hidden" id="page-protecao-contas">

      <div class="page-intro">
        <span class="eyebrow">SEGURANÇA DIGITAL</span>
        <h1>Proteção de contas</h1>
        <p>Veja como proteger seus acessos e informações pessoais.</p>
      </div>

      <div class="panel">
        <h2>Como manter suas contas protegidas?</h2>
        <p>Contas de e-mail, redes sociais, bancos e aplicativos armazenam informações importantes. Por isso, é essencial utilizar boas práticas de segurança.</p>

        <h3>Cuidados essenciais:</h3>
        <ul>
            <li>Crie senhas longas e difíceis de adivinhar.</li>
            <li>Não utilize a mesma senha em todos os serviços.</li>
            <li>Ative a verificação em duas etapas sempre que disponível.</li>
            <li>Não compartilhe suas senhas com outras pessoas.</li>
            <li>Evite acessar contas importantes em dispositivos públicos ou compartilhados.</li>
            <li>Não salve senhas em computadores de uso coletivo.</li>
        </ul>

        <h3>O que é a verificação em duas etapas?</h3>
        <p>É uma camada extra de proteção. Além da senha, o acesso exige uma segunda confirmação, como um código ou uma aprovação pelo celular.</p>

        <div class="warning-box">
            <b>Dica importante:</b> nunca informe códigos de autenticação a pessoas que entrarem em contato com você, mesmo que afirmem ser funcionários de uma empresa.
        </div>

        <button class="btn btn-blue" data-go="seguranca">← Voltar para Segurança Digital</button>
      </div>
    </section>

    <section class="page-section hidden" id="page-chat">
      <div class="page-intro">
        <span class="eyebrow">CONVIVÊNCIA</span>
        <h1>Chat da comunidade</h1>
        <p>Espaços de conversa para aproximar os moradores.</p>
      </div>
      <div class="chat-layout panel">

        <div class="chat-groups">

          <button class="chat-group selected" data-group="Grupo geral">👥 <span>
            <b>Grupo geral</b>
            <small>Conversa com todos</small>
          </span>
        </button>

          <button class="chat-group" data-group="Classificados">📣 <span>
            <b>Classificados</b>
            <small>Produtos e serviços</small>
          </span>
        </button>

          <button class="chat-group" data-group="Bloco A">🏢 <span>
            <b>Bloco A</b>
            <small>Moradores do bloco A</small>
          </span>
        </button>

          <button class="chat-group" data-group="Bloco B">🏢 <span>
            <b>Bloco B</b>
            <small>Moradores do bloco B</small>
          </span>
        </button>

        </div>

        <div class="chat-area">
          <div class="chat-header">
            <b id="chatTitle">Grupo geral</b>
            <small>Respeite os demais moradores.</small>
          </div>

          <div class="chat-messages" id="chatMessages">

            <div class="message">
              <b>Administração</b>
              <p>Bem-vindos ao espaço de conversa da comunidade!</p>
              <small>Hoje, 09:15</small>
            </div>

          </div>

          <form class="chat-form" id="chatForm">
            <input id="chatInput" type="text" placeholder="Escreva uma mensagem..." maxlength="300" required>
            <button class="btn btn-blue" type="submit">Enviar</button>
          </form>
          <small class="demo-note">Demonstração: as mensagens ficam apenas nesta sessão e não são enviadas a outros moradores.</small>
        </div>

      </div>

    </section>

    <section class="page-section hidden" id="page-materiais">

      <div class="page-intro">
        <span class="eyebrow">APRENDA E COMPARTILHE</span>
        <h1>Materiais educativos</h1>
        <p>Consulte conteúdos para usar a tecnologia com mais segurança.</p>
      </div>

      <div class="learning-grid">
        <article class="learning-card featured-learning">
          <span>📘</span>
          <h3>Cartilha de segurança digital</h3>
          <p>Orientações sobre golpes, verificação de mensagens e proteção das contas.</p>
          <button class="btn btn-blue" id="cartilhaButton">Abrir resumo da cartilha</button>
        </article>
        <article class="learning-card">
          <span>🎥</span>
          <h3>Vídeos explicativos</h3>
          <p>Conteúdos curtos para aprender a utilizar recursos digitais.</p>
          <small>Conteúdo a ser adicionado</small>
        </article>
        <article class="learning-card">
          <span>📱</span>
          <h3>Tutoriais de aplicativos</h3>
          <p>Passo a passo para acessar canais e configurar seu celular.</p>
          <small>Conteúdo a ser adicionado</small>
        </article>
        <article class="learning-card">
          <span>❓</span>
          <h3>Perguntas frequentes</h3>
          <p>Respostas para dúvidas comuns sobre segurança digital.</p>
          <small>Conteúdo a ser adicionado</small>
        </article>
      </div>

    </section>

    <section class="page-section hidden" id="page-contatos">

      <div class="page-intro">
        <span class="eyebrow">PRECISA DE AJUDA?</span>
        <h1>Contatos úteis</h1>
        <p>Consulte os canais de atendimento do condomínio.</p>
      </div>

      <div class="contact-grid">
        <article class="contact-card">
          <span>🏢</span>
          <h3>Administração</h3>
          <p>Informações administrativas e comunicados.</p>
          <small>Cadastre aqui o contato oficial.</small>
        </article>
        <article class="contact-card">
          <span>👤</span>
          <h3>Síndico</h3>
          <p>Contato com a gestão do condomínio.</p>
          <small>Cadastre aqui o contato oficial.</small>
        </article>
        <article class="contact-card">
          <span>🚪</span>
          <h3>Portaria</h3>
          <p>Dúvidas sobre acesso e visitantes.</p>
          <small>Cadastre aqui o contato oficial.</small>
        </article>
        <article class="contact-card">
          <span>🚨</span>
          <h3>Emergências</h3>
          <p>Consulte os telefones de emergência adequados.</p>
          <small>Insira apenas números verificados.</small>
        </article>
      </div>
    </section>



    <section class="page-section hidden" id="page-perfil">
      <div class="page-intro">
        <span class="eyebrow">MINHA CONTA</span>
        <h1>Meu perfil</h1>
        <p>Visualize e atualize seus dados pessoais.</p>
      </div>
      
      <div class="panel profile-panel">

        <div class="profile-avatar">AG</div>
        
        <h2>Dados pessoais</h2>

        <form id="profileForm">

            <label>Nome completo</label>
            <input type="text" id="profileName" required>

            <label>E-mail</label>
            <input type="email" id="profileEmail" required>

            <label>Endereço / Bloco / Apartamento</label>
            <input type="text" id="profileAddress">

            <label>Telefone</label>
            <input type="tel" id="profilePhone">

            <button class="btn btn-blue" type="submit">
                Salvar alterações
            </button>

        </form>
      
      </div>
    </section>

    <section class="page-section hidden" id="page-grupos">

    <div class="page-intro">
        <span class="eyebrow">MINHA COMUNIDADE</span>
        <h1>Meus grupos</h1>
        <p>Confira os grupos dos quais você participa.</p>
    </div>

    <div class="group-grid" id="myGroups"></div>
  </section>

  <section class="page-section hidden" id="page-admin">

    <div class="page-intro">
        <span class="eyebrow">ÁREA RESTRITA</span>
        <h1>Gerenciar condomínio</h1>
        <p>Administre os avisos, grupos e integrantes.</p>
    </div>

    <div class="admin-grid">

        <!-- CRIAR AVISO -->
        <div class="panel">
            <h2>📢 Publicar aviso</h2>

            <form id="noticeForm">
                <label>Título do aviso</label>
                <input id="noticeTitle" required>

                <label>Descrição</label>
                <textarea id="noticeDescription" required></textarea>

                <button class="btn btn-blue">
                    Publicar aviso
                </button>
            </form>
        </div>

        <!-- CRIAR GRUPO -->
        <div class="panel">
            <h2>👥 Criar grupo</h2>

            <form id="groupForm">
                <label>Nome do grupo</label>
                <input id="groupName" placeholder="Ex: Bloco C" required>

                <label>Descrição</label>
                <input id="groupDescription" placeholder="Descrição do grupo">

                <button class="btn btn-blue">
                    Criar grupo
                </button>
            </form>
        </div>

        <div class="panel">
            <h2>➕ Adicionar integrante</h2>

            <form id="memberForm">
                <label>Nome do morador</label>
                <input id="memberName" required>

                <label>Grupo</label>
                <select id="memberGroup" required></select>

                <button class="btn btn-blue">
                    Adicionar integrante
                </button>
            </form>
        </div>


        <div class="panel">
            <h2>📋 Grupos cadastrados</h2>
            <div id="adminGroups"></div>
        </div>

    </div>
  </section>

    <footer>Morador Conectado · Tecnologia a favor das pessoas.</footer>
  </main>

  <div class="toast" id="toast" role="status"></div>
</div>
  <script src="script.js"></script>
</body>
</html>
