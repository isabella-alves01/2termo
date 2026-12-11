const fs = require('node:fs');
const path = require('node:path');

const lista = path.join(__dirname, 'maquinas.json');

// Trecho base para carregamento do array json ↓
function carregarDados() {
    if (!fs.existsSync(lista)) return [];
    const texto = fs.readFileSync(lista, 'utf-8');
    if (!texto.trim()) return [];
    return JSON.parse(texto);
}

function salvarMaquinas(maquinas) {
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}

// Script para exclusão de registros
function removerMaquina(id) {
    const maquinas = carregarDados();
    const indice = maquinas.findIndex((m) => m.id === id);
    
    if (indice === -1) {
        console.warn(`[AVISO] Nenhuma maquina encontrada com o ID ${id}. Nada a ser removido`);
        return false;
    }

    // Remove 1 item a partir do índice encontrado 
    const [maquinaRemovida] = maquinas.splice(indice, 1);

    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina '${maquinaRemovida.nome}' (ID: ${maquinaRemovida.id}) foi excluida`);
    return true;
}

// Teste
console.log("Teste - Remover Maquina");
removerMaquina(10);  // Remove a maquina 10
removerMaquina(999); // Tenta remover um ID inexistente


// RESUMO FEITO DURANTE A EXPLIÇÃO DO PROFESSOR, PARA COMPREENDER MELHOR--------------------------------

// Esse código serve para excluir máquinas cadastradas no sistema, utilizando o ID para localizar o registro que será 
// removido. Primeiro, ele carrega os dados do arquivo maquinas.json e utiliza o método .findIndex() para encontrar a posição da máquina na lista. Se não encontrar, apresenta um aviso. Caso encontre, utiliza .splice() para remover a máquina e, em seguida, salvarMaquinas() atualiza o arquivo JSON, salvando a lista sem o registro excluído.

// Exemplo do dia a dia: imagine que uma fábrica vendeu uma máquina ou retirou um equipamento definitivamente de funcionamento. O funcionário informa o ID dela, e o sistema localiza e exclui seu cadastro, mantendo a lista de máquinas atualizada.