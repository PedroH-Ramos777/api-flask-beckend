// Atualiza a hora dinamicamente
function atualizarHora() {
    const agora = new Date();
    document.getElementById('hora').textContent = agora.toLocaleTimeString();
}
setInterval(atualizarHora, 1000);

// Interação com o usuário
document.addEventListener("DOMContentLoaded", () => {
    const botao = document.getElementById("btnEnviar");
    const input = document.getElementById("nomeUsuario");
    const mensagem = document.getElementById("mensagem");

    botao.addEventListener("click", () => {
        const nome = input.value.trim();
        if (nome.length > 0) {
            const hora = new Date().toLocaleTimeString();
            mensagem.innerHTML = `👋 Olá, <strong>${nome}</strong>! Que bom te ver por aqui às <strong>${hora}</strong>.`;
            input.value = "";
        } else {
            mensagem.innerHTML = "⚠️ Por favor, digite seu nome antes de enviar.";
        }
    });
});
