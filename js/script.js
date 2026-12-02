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

// Validação de Telefone: DDD + número (10 ou 11 dígitos), sem letras
function validarTelefone() {
    const valor = inputTelefone.value.trim();

    if (valor === '') {
        mostrarErro(inputTelefone, 'Insira um número de telefone válido.');
        return false;
    }

    if (/[a-zA-Z]/.test(valor)) {
        mostrarErro(inputTelefone, 'O telefone não pode conter letras.');
        return false;
    }

    const apenasNumeros = valor.replace(/\D/g, '');

    if (apenasNumeros.length < 10 || apenasNumeros.length > 11) {
        mostrarErro(inputTelefone, 'Insira um telefone com DDD (10 ou 11 números).');
        return false;
    }

    limparErro(inputTelefone);
    return true;
}

// Validação de CPF: 11 dígitos, bloqueio de repetidos e dígitos verificadores
function validarCpf() {
    const valor = inputCpf.value.trim();
    const cpf = valor.replace(/[.\-\s]/g, '');

    if (!/^\d{11}$/.test(cpf)) {
        mostrarErro(inputCpf, 'O CPF deve conter 11 números.');
        return false;
    }

    // Bloqueia sequências repetidas (ex.: 111.111.111-11)
    if (/^(\d)\1{10}$/.test(cpf)) {
        mostrarErro(inputCpf, 'Insira um CPF válido.');
        return false;
    }

    // Cálculo do 1º dígito verificador
    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += Number(cpf[i]) * (10 - i);
    }
    let resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== Number(cpf[9])) {
        mostrarErro(inputCpf, 'Insira um CPF válido.');
        return false;
    }

    // Cálculo do 2º dígito verificador
    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += Number(cpf[i]) * (11 - i);
    }
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== Number(cpf[10])) {
        mostrarErro(inputCpf, 'Insira um CPF válido.');
        return false;
    }

    limparErro(inputCpf);
    return true;
}

// Validação de Data de nascimento: formato DD/MM/AAAA, data existente e não futura
function validarDataNascimento() {
    const valor = inputNascimento.value.trim();
    const regexData = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    const match = valor.match(regexData);

    if (!match) {
        mostrarErro(inputNascimento, 'Insira uma data válida no formato DD/MM/AAAA.');
        return false;
    }

    const dia = Number(match[1]);
    const mes = Number(match[2]);
    const ano = Number(match[3]);

    // Cria a data e verifica se o JS não precisou "corrigir" o dia/mês (ex.: 31/02 vira 03/03)
    const dataInformada = new Date(ano, mes - 1, dia);
    const dataExiste =
        dataInformada.getFullYear() === ano &&
        dataInformada.getMonth() === mes - 1 &&
        dataInformada.getDate() === dia;

    if (!dataExiste) {
        mostrarErro(inputNascimento, 'Essa data de nascimento não existe.');
        return false;
    }

    // Zera o horário de hoje para comparar apenas dia, mês e ano
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    if (dataInformada > hoje) {
        mostrarErro(inputNascimento, 'A data de nascimento não pode ser no futuro.');
        return false;
    }

    limparErro(inputNascimento);
    return true;
}

// Validação de E-mail: formato com @ e domínio (ex.: nome@email.com)
function validarEmail() {
    const valor = inputEmail.value.trim();
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!regexEmail.test(valor)) {
        mostrarErro(inputEmail, 'Insira um e-mail válido (ex.: nome@email.com).');
        return false;
    }

    limparErro(inputEmail);
    return true;
}

const btnCancelar = document.querySelector('.btn-cancel');

// Função auxiliar: revalida enquanto digita apenas se o campo já estiver com erro
function revalidarSeComErro(input, funcaoValidacao) {
    if (input.closest('.input-group').classList.contains('error')) {
        funcaoValidacao();
    }
}

// Validação ao sair de cada campo (blur)
inputNascimento.addEventListener('blur', validarDataNascimento);
inputCpf.addEventListener('blur', validarCpf);
inputEmail.addEventListener('blur', validarEmail);
inputTelefone.addEventListener('blur', validarTelefone);

// Limpa/revalida durante a digitação (input) quando já existe erro visível
inputNascimento.addEventListener('input', () => revalidarSeComErro(inputNascimento, validarDataNascimento));
inputCpf.addEventListener('input', () => revalidarSeComErro(inputCpf, validarCpf));
inputEmail.addEventListener('input', () => revalidarSeComErro(inputEmail, validarEmail));
inputTelefone.addEventListener('input', () => revalidarSeComErro(inputTelefone, validarTelefone));

// Validação completa ao clicar em "Fazer inscrição"
form.addEventListener('submit', (event) => {
    event.preventDefault();

    // Executa todas as funções separadamente para exibir todos os erros de uma vez
    const nascimentoValido = validarDataNascimento();
    const cpfValido = validarCpf();
    const emailValido = validarEmail();
    const telefoneValido = validarTelefone();

    if (nascimentoValido && cpfValido && emailValido && telefoneValido) {
        alert('Inscrição realizada com sucesso!');
        form.reset();
    }
});

// Botão Cancelar: limpa os campos e remove todas as mensagens de erro
btnCancelar.addEventListener('click', () => {
    form.reset();
    limparErro(inputNascimento);
    limparErro(inputCpf);
    limparErro(inputEmail);
    limparErro(inputTelefone);
});