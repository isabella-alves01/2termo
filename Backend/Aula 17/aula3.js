const { carregarDados } = require("./aula1");

function gerarRelatorioStatus(maquinas) {
    console.log("===RELATORIO DO SUPERVISOR ===");

    console.log(`Total de maquinas cadastradas: ${maquinas.length}`)


//Aplicação de Filtro por status

const emManuntencao = maquinas.filter((m) => m.status === "manuntencao")
console.log(`Maquinas em manutencao (${emManuntencao.length})`);
emManuntencao.forEach((m) => console.log (`- ID ${m.id}: ${m.nome}`));

//Por setor
const setorUsinagem = maquinas.filter((m) => m.setor === 'Usinagem');
console.log(`Maquinas no setor de Usinagem: ${setorUsinagem.length}`);

}

//Teste
const lista = carregarDados();
gerarRelatorioStatus(lista);