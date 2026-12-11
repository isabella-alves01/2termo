const fs = require('node:fs');
const path = require('node:path');

const lista = path.join(__dirname, 'maquinas.json');
 

function carregarDados() {
    //Trecho base para carregamentos de array json
    if (!fs.existsSync(lista)) return[];
    const texto = fs.readFileSync(lista, 'utf-8');
    if(!texto.trim()) return [];
    return JSON.parse(texto);
}
function salvarMaquinas(maquinas) {
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}
 

//trecho de atualização (update) ↓
function atualizarStatus (id, novoStatus) {
   const maquinas = carregarDados();
   const maquina = maquinas.find((m) => m.id === id);


if(!maquina) {
    console.warn(`[AVISO] Maquina com id ${id} nao foi encontrada`);
    return false;
}

const statusAnterior = maquina.status;
maquina.status = novoStatus; //faz a alteração em memória

salvarMaquinas(maquinas);
console.log(`[SUCESSO] Maquina ID ${id} alterada: '${statusAnterior}' -> '${novoStatus}'`);
return true;

}

//Teste

console.log("=== Teste eercicio 6: Atualizar Status ===");
atualizarStatus(2, "operacional"); //Atualiza a máquina id 2
atualizarStatus(999, "operacional") //Testa um ID não existe 



// RESUMO FEITO DURANTE A EXPLIÇÃO DO PROFESSOR, PARA COMPREENDER MELHOR----------------------------------------

// Esse código serve para atualizar o status de uma máquina cadastrada no sistema, permitindo alterar sua situação, por exemplo, de manutenção para operacional. Primeiro, ele carrega as informações do arquivo maquinas.json e utiliza o método .find() para localizar a máquina pelo ID. Se encontrar, guarda o status anterior e altera para o novo status. Depois, utiliza salvarMaquinas() para gravar a atualização no arquivo JSON. Caso não encontre a máquina, apresenta um aviso e cancela a operação.

// Exemplo do dia a dia: imagine que uma máquina de uma fábrica estava em manutenção e voltou a funcionar. O funcionário informa o ID dela, e o sistema atualiza seu status para operacional, mant