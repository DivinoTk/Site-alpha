// auth.js
const formLogin = document.getElementById("form-login");
const formCadastro = document.getElementById("form-cadastro");

// LOGIN
if (formLogin) {
  formLogin.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = formLogin.email.value;
    const senha = formLogin.senha.value;

    try {
      await auth.signInWithEmailAndPassword(email, senha);
      localStorage.setItem("usuarioEmail", email);
      alert("Login realizado com sucesso!");
      window.location.href = "index.html";
    } catch (error) {
      alert("Erro no login: " + error.message);
    }
  });
}
// CADASTRO
if (formCadastro) {
  formCadastro.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = formCadastro.email.value;
    const senha = formCadastro.senha.value;

    try {
      await auth.createUserWithEmailAndPassword(email, senha);
      await db.collection("usuarios").doc(email).set({
        email,
        criadoEm: new Date()
      });
      alert("Cadastro criado!");
      window.location.href = "login.html";
    } catch (error) {
      alert("Erro no cadastro: " + error.message);
    }
  });
}