<?php
include 'conexao.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
  $email = $conn->real_escape_string($_POST['email']);
  $senha = $_POST['senha'];

  $sql = "SELECT * FROM usuarios WHERE email='$email'";
  $result = $conn->query($sql);

  if ($result->num_rows == 1) {
    $user = $result->fetch_assoc();
    if (password_verify($senha, $user['senha'])) {
      // Login ok - aqui você pode iniciar sessão etc.
      echo json_encode(["status" => "sucesso", "mensagem" => "Login efetuado com sucesso!", "nome" => $user['nome']]);
    } else {
      echo json_encode(["status" => "erro", "mensagem" => "Senha incorreta!"]);
    }
  } else {
    echo json_encode(["status" => "erro", "mensagem" => "Usuário não encontrado!"]);
  }
}
?>
