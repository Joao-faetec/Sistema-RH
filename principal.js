// Exemplo simples para colocar nome do usuário (pode vir do backend ou login)
window.onload = function() {
  // Simulando nome do usuário logado
  const nomeUsuario = "Jan Carlos";
  document.getElementById("nomeUsuario").textContent = nomeUsuario;
};

function logout() {
  alert("Você saiu do sistema.");
  // Aqui você pode redirecionar para a tela de login, por exemplo:
  window.location.href = "index.html";
}
