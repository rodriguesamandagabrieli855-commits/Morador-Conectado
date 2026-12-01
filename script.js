const notices = [
  {day:"21",month:"NOV",title:"Assembleia de moradores",description:"Confira a data, o horário e as informações da próxima assembleia."},
  {day:"18",month:"NOV",title:"Manutenção na área da piscina",description:"Serviço programado. Consulte os detalhes com a administração."},
  {day:"15",month:"NOV",title:"Orientações sobre visitantes",description:"Lembre-se de seguir os procedimentos de identificação na portaria."}
];

function renderNotices(targetId) {
  const target = document.getElementById(targetId);
  target.innerHTML = notices.map(n => `
    <article class="notice-row">
      <div class="notice-date">${n.day}<small>${n.month}</small></div>
      <div class="notice-text"><b>${n.title}</b><p>${n.description}</p></div>
      <span class="official-label">Oficial</span>
    </article>`).join("");
}
renderNotices("latestNotices");
renderNotices("allNotices");

const pages = [
    "inicio",
    "projeto",
    "avisos",
    "seguranca",
    "mensagens-falsas",
    "boletos-falsificados",
    "links-suspeitos",
    "protecao-contas",
    "chat",
    "materiais",
    "contatos",
    "grupos",
    "perfil",
    "admin"
];

function showPage(page) {

    if (page === "admin" &&
        (!currentUser || currentUser.role !== "admin")) {
        alert("Acesso permitido somente ao administrador.");
        return;
    }

    pages.forEach(name => {
        document.getElementById(`page-${name}`)
            .classList.toggle("hidden", name !== page);
    });

    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle("active", button.dataset.page === page);
    });

    if (page === "grupos") renderMyGroups();
    if (page === "admin") renderAdminGroups();

    window.scrollTo({top: 0, behavior: "smooth"});
}
document.querySelectorAll("[data-page]").forEach(button => button.addEventListener("click", () => showPage(button.dataset.page)));
document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => showPage(button.dataset.go)));

// ABRIR ORIENTAÇÕES DE SEGURANÇA DIGITAL

document.querySelectorAll(".sgdigital").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.id);
    });
});

const toast = document.getElementById("toast");
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
document.getElementById("notificationButton").addEventListener("click", () => showToast("Você está em dia com as notificações demonstrativas."));

document.getElementById("cartilhaButton").addEventListener("click", () => {
  showToast("Aqui poderá ser aberto o PDF da cartilha de segurança digital.");
});

let currentGroup = "Grupo geral";
document.querySelectorAll(".chat-group").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".chat-group").forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    currentGroup = button.dataset.group;
    document.getElementById("chatTitle").textContent = currentGroup;
    document.getElementById("chatMessages").innerHTML = `<div class="message"><b>${currentGroup}</b><p>Você está visualizando este grupo de demonstração.</p><small>Agora</small></div>`;
  });
});

document.getElementById("chatForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.getElementById("chatInput");
  const value = input.value.trim();
  if (!value) return;
  const message = document.createElement("div");
  message.className = "message";
  const author = document.createElement("b");
  author.textContent = "Você";
  const paragraph = document.createElement("p");
  paragraph.textContent = value;
  const time = document.createElement("small");
  time.textContent = "Agora";
  message.append(author, paragraph, time);
  document.getElementById("chatMessages").appendChild(message);
  input.value = "";
});



/* ===== LOGIN E TIPOS DE ACESSO ===== */

let currentUser = null;

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const userType = document.getElementById("userType").value;

    // Credenciais de demonstração para administrador
    if (userType === "admin" &&
        (email !== "admin@morador.com" || password !== "Admin123")) {
        alert("Credenciais de administrador inválidas.");
        return;
    }

    currentUser = {
        name: userType === "admin" ? "Administrador" : email.split("@")[0],
        email: email,
        address: "",
        phone: "",
        role: userType
    };

    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("appContent").classList.remove("hidden");

    document.querySelector(".user-name").textContent =
        "Olá, " + currentUser.name + "!";

    // Exibe o menu administrativo somente para administradores
    document.querySelectorAll(".admin-only").forEach(item => {
        item.classList.toggle("hidden", userType !== "admin");
    });

    // Preenche os dados do perfil
    loadProfile();

    showPage("inicio");
});


/* ===== GRUPOS DO CONDOMÍNIO ===== */

let groups = [
    {
        name: "Grupo geral",
        description: "Conversa com todos da comunidade",
        members: ["Administrador"]
    },
    {
        name: "Classificados",
        description: "Produtos e serviços",
        members: ["Administrador"]
    },
    {
        name: "Grupo local",
        description: "Conversa dos integrantes do grupo",
        members: ["Administrador"]
    },
    {
        name: "Grupo de convivência",
        description: "Conversa dos integrantes do grupo",
        members: ["Administrador"]
    }
];

/* Criar grupo */

document.getElementById("groupForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("groupName").value.trim();
    const description = document.getElementById("groupDescription").value.trim();

    if (groups.some(group => group.name.toLowerCase() === name.toLowerCase())) {
        alert("Já existe um grupo com esse nome.");
        return;
    }

    groups.push({
        name,
        description,
        members: []
    });

    this.reset();

    renderAdminGroups();
    updateGroupOptions();

    alert("Grupo criado com sucesso!");
});

/* Atualizar opções de grupos */

function updateGroupOptions() {
    const select = document.getElementById("memberGroup");

    select.innerHTML = "";

    groups.forEach((group, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = group.name;
        select.appendChild(option);
    });
}

updateGroupOptions();

/* Adicionar integrante */

document.getElementById("memberForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("memberName").value.trim();
    const groupIndex = Number(document.getElementById("memberGroup").value);

    const group = groups[groupIndex];

    if (!group) return;

    if (group.members.some(member => member.toLowerCase() === name.toLowerCase())) {
        alert("Esse integrante já está no grupo.");
        return;
    }

    group.members.push(name);

    this.reset();

    renderAdminGroups();

    alert("Integrante adicionado com sucesso!");
});

/* Mostrar grupos no painel administrativo */

function renderAdminGroups() {
    const container = document.getElementById("adminGroups");

    container.innerHTML = "";

    groups.forEach((group, index) => {
        const item = document.createElement("div");
        item.className = "admin-group-item";

        const info = document.createElement("div");
        const title = document.createElement("b");
        title.textContent = group.name;

        const details = document.createElement("small");
        details.textContent = ` ${group.members.length} integrante(s)`;

        info.append(title, document.createElement("br"), details);

        const remove = document.createElement("button");
        remove.textContent = "Excluir";

        remove.addEventListener("click", () => {
            if (confirm(`Deseja excluir o grupo ${group.name}?`)) {
                groups.splice(index, 1);
                renderAdminGroups();
                updateGroupOptions();
                renderMyGroups();
            }
        });

        item.append(info, remove);
        container.appendChild(item);
    });
}

/* Mostrar grupos do morador */

function renderMyGroups() {
    const container = document.getElementById("myGroups");

    container.innerHTML = "";

    if (!currentUser) return;

    const myGroups = groups.filter(group =>
        group.members.some(member =>
            member.toLowerCase() === currentUser.name.toLowerCase()
        )
    );

    if (myGroups.length === 0) {
        container.textContent = "Você ainda não participa de nenhum grupo.";
        return;
    }

    myGroups.forEach(group => {
        const card = document.createElement("article");
        card.className = "learning-card";

        const title = document.createElement("h3");
        title.textContent = "👥 " + group.name;

        const description = document.createElement("p");
        description.textContent = group.description || "Grupo do comunidade.";

        const count = document.createElement("small");
        count.textContent = group.members.length + " integrante(s)";

        card.append(title, description, count);
        container.appendChild(card);
    });
}


/* ===== PUBLICAÇÃO DE AVISOS ===== */

document.getElementById("noticeForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!currentUser || currentUser.role !== "admin") {
        alert("Você não tem permissão para publicar avisos.");
        return;
    }

    const title = document.getElementById("noticeTitle").value.trim();
    const description = document.getElementById("noticeDescription").value.trim();

    if (!title || !description) return;

    const today = new Date();

    notices.unshift({
        day: String(today.getDate()).padStart(2, "0"),
        month: today.toLocaleString("pt-BR", {month: "short"}).replace(".", "").toUpperCase(),
        title: title,
        description: description
    });

    renderNotices("latestNotices");
    renderNotices("allNotices");

    this.reset();

    alert("Aviso publicado com sucesso!");
});


/* ===== PERFIL DO MORADOR ===== */

function loadProfile() {
    document.getElementById("profileName").value = currentUser.name;
    document.getElementById("profileEmail").value = currentUser.email;
    document.getElementById("profileAddress").value = currentUser.address;
    document.getElementById("profilePhone").value = currentUser.phone;
}

document.getElementById("profileForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    currentUser.name = document.getElementById("profileName").value.trim();
    currentUser.email = document.getElementById("profileEmail").value.trim();
    currentUser.address = document.getElementById("profileAddress").value.trim();
    currentUser.phone = document.getElementById("profilePhone").value.trim();

    document.querySelector(".user-name").textContent =
        "Olá, " + currentUser.name + "!";

    document.querySelector(".user-avatar").textContent =
        currentUser.name.split(" ").map(word => word[0]).slice(0, 2).join("").toUpperCase();

    alert("Seus dados foram atualizados!");

    renderMyGroups();
});
