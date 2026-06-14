/* =========================================================================
   ARQUIVO JAVASCRIPT - CONTROLE DE ALTO CONTRASTE (MODO ESCURO)
   ========================================================================= */

// 1. Seleciona os elementos do HTML que vamos precisar modificar
const botaoDarkMode = document.getElementById('dark-mode-toggle');
const iconeBotao = botaoDarkMode.querySelector('i');

// 2. Função para ATIVAR o Modo Escuro
function ligarModoEscuro() {
    document.body.classList.add('dark-mode');     // Adiciona a classe no body
    iconeBotao.classList.remove('fa-moon');       // Remove o ícone de lua
    iconeBotao.classList.add('fa-sun');           // Coloca um ícone de sol (sinalizando que pode voltar ao claro)
    localStorage.setItem('preferencia-tema', 'escuro'); // Salva a escolha no navegador
}

// 3. Função para DESATIVAR o Modo Escuro (Voltar ao Modo Claro)
function desligarModoEscuro() {
    document.body.classList.remove('dark-mode');  // Remove a classe do body
    iconeBotao.classList.remove('fa-sun');        // Remove o ícone de sol
    iconeBotao.classList.add('fa-moon');          // Coloca o ícone de lua novamente
    localStorage.setItem('preferencia-tema', 'claro'); // Salva a escolha no navegador
}

// 4. VERIFICAÇÃO AUTOMÁTICA: Quando o site abre, ele checa se o usuário já escolheu o modo escuro antes
const temaSalvo = localStorage.getItem('preferencia-tema');

if (temaSalvo === 'escuro') {
    ligarModoEscuro(); // Se já estava escuro antes, mantém escuro ao atualizar
}

// 5. OUVINTE DE EVENTO: Fica esperando o usuário clicar no botão redondo
botaoDarkMode.addEventListener('click', () => {
    
    // Se o site JÁ ESTIVER no modo escuro, nós desligamos
    if (document.body.classList.contains('dark-mode')) {
        desligarModoEscuro();
    } 
    // Se o site ESTIVER no modo claro, nós ligamos o modo escuro
    else {
        ligarModoEscuro();
    }
});
