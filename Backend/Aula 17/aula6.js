const fs = require('node:fs'); // puxa o módulo que mexe nos arquivos (lê, cria, edita)
const path = require('node:path'); // puxa o módulo que ajeita os caminhos das pastas

const lista = path.join(__dirname, 'maquinas.json'); // junta a pasta atual com o nome do arquivo pra achar o maquinas.json
 

function carregarDados() {
    //Trecho base para carregamentos de array json
    if (!fs.existsSync(lista)) return[]; // se o arquivo ainda não existir, devolve uma lista vazia pra não quebrar
    const texto = fs.readFileSync(lista, 'utf-8'); // lê tudo que tá escrito dentro do arquivo em formato de texto
    if(!texto.trim()) return []; // se o arquivo tiver vazio ou só com espaços, devolve uma lista vazia também
    return JSON.parse(texto); // transforma o texto JSON de volta pra uma lista (array) que o JS entende
}
function salvarMaquinas(maquinas) {
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8'); // transforma a lista em texto JSON bonitinho e grava tudo no arquivo
}
 

//trecho de atualização (update) ↓
function atualizarStatus (id, novoStatus) {
   const maquinas = carregarDados(); // carrega a lista atual de máquinas salvas
   const maquina = maquinas.find((m) => m.id === id); // procura na lista a máquina que tem o ID exato que a gente passou


if(!maquina) { // se não achar nenhuma máquina com esse ID, entra aqui
    console.warn(`[AVISO] Maquina com id ${id} nao foi encontrada`); // avisa no terminal que o ID não existe
    return false; // cancela a função e sai fora
}

const statusAnterior = maquina.status; // guarda o status antigo só pra mostrar no aviso depois
maquina.status = novoStatus; //faz a alteração em memória

salvarMaquinas(maquinas); // salva a lista atualizada lá no arquivo JSON
console.log(`[SUCESSO] Maquina ID ${id} alterada: '${statusAnterior}' -> '${novoStatus}'`); // mostra no terminal que deu bom e o que mudou
return true; // confirma que deu certo

}

//Teste

console.log("=== Teste eercicio 6: Atualizar Status ===");
atualizarStatus(2, "operacional"); //Atualiza a máquina id 2
atualizarStatus(999, "operacional") //Testa um ID não existe 


// RESUMO
// Esse código atualiza o status de uma máquina que já tá cadastrada (tipo mudar de manutenção pra operacional). Ele puxa a lista de máquinas com o carregarDados() e usa o .find() pra achar a máquina pelo ID. Se achar, ele troca o status antigo pelo novo e salva tudo no arquivo usando o salvarMaquinas(). Se o ID não existir, ele dá um aviso no terminal e não mexe em nada.