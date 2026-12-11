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

// Atualizar a trava de segurança do ID
function atualizarMaquina(id, dadosAtualizados) {
    const maquinas = carregarDados(); // carrega a lista atual de máquinas salvas
    const indice = maquinas.findIndex((m) => m.id === id); // acha a posição (índice) da máquina na lista pelo ID

    if (indice === -1) { // se retornar -1 é porque não achou a máquina na lista
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada.`) // avisa no terminal que o ID não existe
        return false; // cancela a função e sai fora
    }
    // Trava:
    if ('id' in dadosAtualizados && dadosAtualizados.id !== id) { // confere se mandaram um ID novo tentando trocar o original
        console.warn("[SEGURANCA] Tentativa de alterar o ID bloqueada. O ID original foi mantido."); // dá um puxão de orelha no terminal
        delete dadosAtualizados.id; // apaga esse ID novo do pacote pra não sobrescrever o original
    }
    // Mesclar dados atualizados com antigos
    maquinas[indice] = { // pega a máquina lá na posição dela e atualiza os dados
        ...maquinas[indice], // mantém tudo que ela já tinha antes
        ...dadosAtualizados // joga por cima só o que veio de novo
    };
    salvarMaquinas(maquinas); // salva a lista atualizada lá no arquivo JSON
    console.log(`[SUCESSO] Maquina ID ${id} atualizada com sucesso`), // avisa no terminal que deu bom
    maquinas[indice];
    return true; // confirma que deu certo
   
}
console.log("Teste de atualizacao seguro")
atualizarMaquina(3, { // tenta atualizar a máquina 3 mudando nome, setor, status e tentando forçar um ID novo (que vai ser bloqueado)
    nome: "Presa 200T Chinellato",
    setor: "Estampagem Pesada",
    status: "manutencao",
    id: 436457
});


// RESUMO
// Esse código atualiza os dados de uma máquina já cadastrada, mas com uma trava pra ninguém conseguir mudar o ID dela. Ele carrega a lista e usa o .findIndex() pra achar a posição da máquina. Se alguém mandar um ID diferente junto com os dados novos, o código barra e apaga esse ID novo por segurança. Depois, ele usa o spread (...) pra juntar os dados antigos com os novos sem perder o que não foi alterado, e salva tudo no arquivo JSON com o salvarMaquinas().


