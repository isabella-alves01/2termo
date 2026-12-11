const fs = require('node:fs'); // mexe nos arquivos 
const path = require("node:path"); // ajeita os caminhos das pastas pra achar os arquivos

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json'); // junta a pasta atual com o nome do arquivo pra não dar erro de caminho

function salvarDados(maquinas) { // função que pega a lista de máquinas e salva
    const jsonTexto = JSON.stringify(maquinas, null, 2); // transforma o código JS em texto JSON bonitinho

    // salva tudo no PC
    fs.writeFileSync(CAMINHO_ARQUIVO, jsonTexto, 'utf-8'); // joga o texto dentro do arquivo maquinas.json
    console.log("Base de dados atualizada no disco com sucesso!"); // avisa no terminal que deu bom
}

// lista inicial de máquinas pra testar
const dadosIniciais = [
    { id: 1, nome: "Torno CNC", setor: "usinagem", status: "operacional" },  
    { id: 2, nome: "Fresadora Ferramenteira", setor: "usinagem", status: "manutencao" },
    { id: 3, nome: "Prensa 50T", setor: "estamparia", status: "operacional" }
];

// roda a função
salvarDados(dadosIniciais); // manda salvar a lista acima
module.exports = { salvarDados }; // libera essa função pra usar em outros arquivos


// RESUMO
// Esse código salva as máquinas num arquivo chamado maquinas.json. Ele usa o 'path' pra achar a pasta certa e o 'fs' pra mexer no arquivo. A função salvarDados() pega a lista de máquinas, transforma em texto JSON com o JSON.stringify() e grava tudo no disco usando o fs.writeFileSync(). No final, ele já manda salvar uma lista inicial de 3 máquinas e exporta a função pra gente poder reutilizar em outros arquivos do projeto.







