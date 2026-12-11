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


















