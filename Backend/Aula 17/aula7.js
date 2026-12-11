const fs = require('node:fs');
const path = require('node:path');

const lista = path.join(__dirname, 'maquinas.json');

// Trecho base para carregamento do array json ↓
function carregarDados() {
    if (!fs.existsSync(lista)) return [];
    const texto = fs.readFileSync(lista, 'utf-8');
    if(!texto.trim()) return [];
    return JSON.parse(texto);
}
function salvarMaquinas(maquinas) {
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}

// Atualizar a trava de segurança do ID
function atualizarMaquina(id, dadosAtualizados) {
    const maquinas = carregarDados();
    const indice = maquinas.findIndex((m) => m.id === id);

    if (indice === -1) {
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada.`)
        return false;
    }
    // Trava:
    if ('id' in dadosAtualizados && dadosAtualizados.id !== id) {
        console.warn("[SEGURANCA] Tentativa de alterar o ID bloqueada. O ID original foi mantido.");
        delete dadosAtualizados.id;
    }
    // Mesclar dados atualizados com antigos
    maquinas[indice] = {
        ...maquinas[indice],
        ...dadosAtualizados
    };
    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina ID ${id} atualizada com sucesso`),
    maquinas[indice];
    return true;
   
}
console.log("Teste de atualizacao seguro")
atualizarMaquina(3, {
    nome: "Presa 200T Chinellato",
    setor: "Estampagem Pesada",
    status: "manutencao",
    id: 436457
});



// RESUMO FEITO DURANTE A EXPLIÇÃO DO PROFESSOR, PARA COMPREENDER MELHOR----------------------------------------

// Esse código serve para atualizar as informações de uma máquina cadastrada no sistema, mantendo seu ID original protegido. Primeiro, ele carrega os dados do arquivo maquinas.json e utiliza o método .findIndex() para localizar a máquina pelo ID. Se não encontrar, apresenta um aviso. Caso encontre, verifica se alguém está tentando alterar o ID e bloqueia essa mudança por segurança. Depois, utiliza o operador ... (spread) para juntar as informações antigas com as novas, mantendo os dados que não foram modificados. Por fim, salva as alterações no arquivo JSON.

// Exemplo do dia a dia: imagine que um funcionário precise atualizar o nome, o setor e o status de uma máquina da fábrica. O sistema permite essas alterações, mas impede que o número de identificação original seja trocado, evitando erros e mantendo o controle correto do cadastro.