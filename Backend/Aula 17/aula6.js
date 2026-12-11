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