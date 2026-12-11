const fs = require('node:fs'); // puxa o módulo que mexe nos arquivos (lê, cria, edita)
const path = require('node:path'); // puxa o módulo que ajeita os caminhos das pastas

const lista = path.join(__dirname, 'maquinas.json'); // junta a pasta atual com o nome do arquivo pra achar o maquinas.json

// Trecho base para carregamento do array json ↓
function carregarDados() {
    if (!fs.existsSync(lista)) return []; // se o arquivo ainda não existir, devolve uma lista vazia pra não quebrar
    const texto = fs.readFileSync(lista, 'utf-8'); // lê tudo que tá escrito dentro do arquivo em formato de texto
    if(!texto.trim()) return []; // se o arquivo tiver vazio ou só com espaços, devolve uma lista vazia também
    return JSON.parse(texto); // transforma o texto JSON de volta pra uma lista (array) que o JS entende
}

function salvarMaquinas(maquinas) {
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8'); // transforma a lista em texto JSON bonitinho e grava tudo no arquivo
}

// Script para exclusão de registros
function removerMaquina(id) {
    const maquinas = carregarDados(); // carrega a lista atual de máquinas salvas
    const indice = maquinas.findIndex((m) => m.id === id); // procura a posição (índice) da máquina na lista pelo ID
    
    if (indice === -1) { // se retornar -1 é porque não achou nenhuma máquina com esse ID
        console.warn(`[AVISO] Nenhuma maquina encontrada com o ID ${id}. Nada a ser removido`); // avisa no terminal que não achou nada pra apagar
        return false; // cancela a função e sai fora
    }

    // Remove 1 item a partir do índice encontrado 
    const [maquinaRemovida] = maquinas.splice(indice, 1); // arranca a máquina da lista naquela posição e guarda ela numa variável só pra mostrar o nome depois

    salvarMaquinas(maquinas); // salva a lista atualizada (já sem a máquina) lá no arquivo JSON
    console.log(`[SUCESSO] Maquina '${maquinaRemovida.nome}' (ID: ${maquinaRemovida.id}) foi excluida`); // avisa no terminal que apagou certinho
    return true; // confirma que deu certo
}

// Teste
console.log("Teste - Remover Maquina");
removerMaquina(10);  // tenta apagar a máquina com ID 10
removerMaquina(999); // tenta apagar um ID que não existe (vai dar aviso)


// RESUMO
// Esse código serve pra apagar uma máquina cadastrada no sistema usando o ID dela. Ele puxa a lista do arquivo maquinas.json e usa o .findIndex() pra achar a posição da máquina. Se não achar, manda um aviso no terminal e não faz nada. Se achar, ele usa o .splice() pra arrancar a máquina da lista e depois chama o salvarMaquinas() pra atualizar o arquivo JSON sem ela.