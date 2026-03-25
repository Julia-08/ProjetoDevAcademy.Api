//configurações Globais

const API_URL = "http://localhost:5221/api";
const TOKEN_KEY = "app_auth_token";

const messageBox = document.getElementById("message-box");
function mostrarMensagem(texto, type = "error") {
  if (!messageBox) return;
  messageBox.textContext = texto;
  messageBox.className = type === "error" ? "msg-error" : "msg-sucess";
  messageBox.style.display = "block";
  setTimeout(() => {
    messageBox.style.display = "none;";
  }, 4000);
}

//LOGIN
const loginForm = document.getElementById("informacoes");
if (loginForm) {
  const loginEmail = document.getElementById("userName");
  const loginsenha = document.getElementById("password");
  const loginBtn = document.getElementById("btn");

  const loginSection = document.getElementById("login-section");
  const dashboardSection = document.getElementById("dashboard-section");
  const fetchDataBtn = document.getElementById("fetch-data-btn");
  const apiDataBox = document.getElementById("api-data");
  const logoutBtn = document.getElementById("logout-btn");

  function initIndex() {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      loginSection.classList.add("hidden");
      dashboardSection.classList.remove("hidden");
    } else {
      dashboardSection.classList.add("hidden");
      loginSection.classList.remove("hidden");
    }
  }

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const userName = loginEmail.value;
    const password = loginsenha.value;

    try {
      loginBtn.textContent = "Aguarde...";
      loginBtn.disabled = true;

      const response = await fetch(`${API_URL}/Auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userName, password }),
      });
      const dados = await response.json();
      if (!response.ok)
        throw new Error(dados.mensagem || "Credencias invalidas");
      if (dados.token) {
        localStorage.setItem(TOKEN_KEY, dados.token);
        console.log("Token armazenado", dados.token);
        /* sessionStorage.setItem('userEmail', email); */
        initIndex();
      }
    } catch (error) {
      mostrarMensagem(error, "error");
    } finally {
      loginBtn.disabled = false;
      loginBtn.textContent = "Entrar";
    }
  });

  function logout() {
    // deleta as informaçoes do token que foram gurdadas localmente
    localStorage.removeItem(TOKEN_KEY);
    //chma a função para mostrar/ esconder login
    initIndex();
    // esconde a sessão com dados da api
    apiDataBox.style.display = "none";
  }
  // escuta do botão de logout
  logoutBtn.addEventListener("click", logout);

  initIndex();
}
//REGISTRO  
const registroForm = document.getElementById("login-form");
if(registroForm){
    if(localStorage.getItem(TOKEN_KEY)){
        window.location.href ='index2.html'
    }
    const Nome = document.getElementById("nome");
    const UserName = document.getElementById("userName");
    const Password = document.getElementById("password"); 
    const Confirmapassword = document.getElementById("confirmapassword");
    const btnRegistro = document.getElementById("btn");
    const Role = document.getElementById("role");
    const formRegistro = document.getElementById("login-form");

    formRegistro.addEventListener('submit', async (event) => {
        event.preventDefault();
        const nome = Nome.value;
        const userName = UserName.value;
        const password = Password.value;
        const confirmapassword = Confirmapassword.value;
        const role = Role.value;

        if(password !== confirmapassword){
            return mostrarMensagem('As senhas não coincidem', 'error'); 
        }
        try{
         btnRegistro.disabled = true;
         btnRegistro.textContent = 'Aguarde...';

         const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: {'Content-Type' : 'application/json'},
            body: JSON.stringify({nome, userName, password, role})
         });

         const dados = await response.json();
         
         if(!response.ok) throw new Error (dados.mensagem || 'Erro ao criar conta.');
         alert('Conta criado com sucesso! Faça seu login.');
         window.location.href = 'index2.html'

        }catch(error) {
         mostrarMensagem(error, 'error');
        } finally{
            btnRegistro.disabled = false;
            btnRegistro.textContent = 'Registrar';
        }
    })
}