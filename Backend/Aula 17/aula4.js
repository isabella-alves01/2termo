const fs = require('node:fs');
const path = require("node:path");

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

function salvarDados(maquinas) {
    const jsonTexto = JSON.stringify(maquinas, null, 2);

    // Gravacao das informacoes no disco
    fs.writeFileSync(CAMINHO_ARQUIVO, jsonTexto, 'utf-8');
    console.log("Base de dados atualizada no disco com sucesso!");
}

// Dados para iniciar a gravação
const dadosIniciais = [
    { id: 1, nome: "Torno CNC", setor: "usinagem", status: "operacional" },
    { id: 2, nome: "Fresadora Ferramenteira", setor: "usinagem", status: "manutencao" },
    { id: 3, nome: "Prensa 50T", setor: "estamparia", status: "operacional" }
];

// Chamar Funcao
salvarDados(dadosIniciais);
module.exports = { salvarDados };



// RESUMO FEITO DURANTE A EXPLIÇÃO DO PROFESSOR, PARA COMPREENDER MELHOR-----------------------------------------

// Esse código serve para salvar e atualizar as informações das máquinas no arquivo maquinas.json. Ele utiliza os módulos fs e path para localizar e acessar o arquivo. A função salvarDados() recebe uma lista de máquinas e utiliza JSON.stringify() para transformar os dados JavaScript em texto JSON. Depois, o fs.writeFileSync() grava essas informações no arquivo, atualizando a base de dados. O código também apresenta três máquinas iniciais para começar o cadastro e exporta a função para ser utilizada em outros arquivos.

// Exemplo do dia a dia: imagine uma fábrica que precisa registrar suas máquinas. O funcionário cadastra o nome, o setor e o status de cada uma, e o sistema salva essas informações em um arquivo para que possam ser consultadas posteriormente, sem precisar cadastrar tudo novamente.
















