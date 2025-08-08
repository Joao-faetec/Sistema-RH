<?php
include 'conexao.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
  $nome = $conn->real_escape_string($_POST['nome']);
  $email = $conn->real_escape_string($_POST['email']);
  $senha = password_hash($_POST['senha'], PASSWORD_DEFAULT);

  // Verificar se email já existe
  $sql = "SELECT * FROM usuarios WHERE email='$email'";
  $result = $conn->query($sql);

  if ($result->num_rows > 0) {
    echo json_encode(["status" => "erro", "mensagem" => "Email já cadastrado!"]);
    exit;
  }

  // Inserir novo usuário
  $sql = "INSERT INTO usuarios (nome, email, senha) VALUES ('$nome', '$email', '$senha')";
  if ($conn->query($sql) === TRUE) {
    echo json_encode(["status" => "sucesso", "mensagem" => "Cadastro realizado com sucesso!"]);
  } else {
    echo json_encode(["status" => "erro", "mensagem" => "Erro ao cadastrar."]);
  }
}
?>
