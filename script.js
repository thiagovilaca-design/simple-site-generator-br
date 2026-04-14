function gerar() {
  const nome = document.getElementById("nome").value;
  const servico = document.getElementById("servico").value;
  const whats = document.getElementById("whats").value;

  const conteudo = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>${nome}</title>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
  color: white;
  text-align: center;

  background: radial-gradient(circle at 20% 30%, #00ffe022, transparent 40%),
              radial-gradient(circle at 80% 70%, #ff00c822, transparent 40%),
              #000;
}

/* HEADER */
header {
  padding: 20px;
  background: rgba(0,0,0,0.6);
  backdrop-filter: blur(10px);
  box-shadow: 0 5px 20px rgba(0,255,200,0.2);
}

header h1 {
  margin: 0;
  font-size: 2em;
  background: linear-gradient(90deg, #00ffe0, #ff00c8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* CONTEÚDO */
.container {
  margin-top: 80px;
  padding: 20px;
}

h2 {
  font-size: 1.5em;
  color: #00ffe0;
}

/* BOTÃO */
button {
  margin-top: 20px;
  padding: 15px 30px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(45deg, #00ffe0, #ff00c8);
  color: black;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 0 15px rgba(255,0,200,0.5);
  transition: 0.3s;
}

button:hover {
  transform: scale(1.05);
}
</style>

</head>

<body>

<header>
  <h1>${nome}</h1>
</header>

<div class="container">
  <h2>Especialistas em ${servico}</h2>

  <p>Atendimento rápido e profissional.</p>

  <a href="https://wa.me/${whats}">
    <button>Fale no WhatsApp</button>
  </a>
</div>

</body>
</html>
`;

  const blob = new Blob([conteudo], { type: "text/html" });
  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = nome.replace(/\s+/g, "_") + ".html";
  link.click();
}