// Processa o formulário de cadastro do modal na página inicial
async function salvaLogin(event) {
    event.preventDefault();

    const login = document.getElementById('txt_login').value.trim().toLowerCase();
    const nome = document.getElementById('txt_nome').value.trim();
    const email = document.getElementById('txt_email').value.trim(); // opcional
    const senha = document.getElementById('txt_senha').value;
    const senha2 = document.getElementById('txt_senha2').value;
    const botao = document.getElementById('btn_salvar');

    if (!/^[a-z0-9_]{3,20}$/.test(login)) {
        alert('O usuário deve ter de 3 a 20 caracteres: letras, números ou "_" (sem espaços).');
        return;
    }
    if (!nome) {
        alert('Informe o nome completo.');
        return;
    }
    if (senha.length < 6) {
        alert('A senha deve ter pelo menos 6 caracteres.');
        return;
    }
    if (senha !== senha2) {
        alert('As senhas informadas não conferem.');
        return;
    }

    botao.disabled = true;
    try {
        // addUser (login.js) gera o hash e só retorna depois de salvar no servidor
        await addUser(nome, login, senha, email);
        alert('Usuário salvo com sucesso! Agora você pode fazer login.');
        bootstrap.Modal.getOrCreateInstance(document.getElementById('loginModal')).hide();
        window.location.href = LOGIN_URL;
    } catch (erro) {
        console.error(erro);
        alert(erro.message);
    } finally {
        botao.disabled = false;
    }
}

// Associa o evento de envio ao formulário de cadastro
document.addEventListener('DOMContentLoaded', function () {
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', salvaLogin);
    }
});
