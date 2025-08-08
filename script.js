function virar() {
  const card = document.getElementById("card");
  card.classList.toggle("virado");
}

function mostrarMensagemErro(msg) {
  const erro = document.getElementById("erroLogin");
  erro.textContent = msg;
}

function validarLogin() {
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();

  fetch('login.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    body: `email=${encodeURIComponent(email)}&senha=${encodeURIComponent(senha)}`
  })
  .then(res => res.json())
  .then(data => {
    if (data.status === "sucesso") {
      alert(data.mensagem);
      // Redirecione para a página principal, por exemplo:
      window.location.href = "principal.html";
    } else {
      mostrarMensagemErro(data.mensagem);
    }
  })
  .catch(() => mostrarMensagemErro("Erro ao conectar com servidor."));

  return false; // evita envio tradicional
}

function cadastrarUsuario() {
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("emailCadastro").value.trim();
  const senha = document.getElementById("senhaCadastro").value.trim();

  fetch('cadastrar.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    body: `nome=${encodeURIComponent(nome)}&email=${encodeURIComponent(email)}&senha=${encodeURIComponent(senha)}`
  })
  .then(res => res.json())
  .then(data => {
    if (data.status === "sucesso") {
      alert(data.mensagem);
      virar();
    } else {
      alert(data.mensagem);
    }
  })
  .catch(() => alert("Erro ao conectar com servidor."));

  return false;
}
