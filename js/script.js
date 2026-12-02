const form = document.getElementById('form-inscricao');
const inputNascimento = document.getElementById('nascimento');
const inputCpf = document.getElementById('cpf');
const inputEmail = document.getElementById('email');
const inputTelefone = document.getElementById('telefone');

// Exibe a borda vermelha e a mensagem de erro abaixo do campo
function mostrarErro(input, mensagem) {
    const inputGroup = input.closest('.input-group');
    const spanErro = inputGroup.querySelector('.error-message');

    inputGroup.classList.add('error');
    spanErro.textContent = mensagem;
}

// Remove o estado de erro e limpa a mensagem abaixo do campo
function limparErro(input) {
    const inputGroup = input.closest('.input-group');
    const spanErro = inputGroup.querySelector('.error-message');

    inputGroup.classList.remove('error');
    spanErro.textContent = '';
}