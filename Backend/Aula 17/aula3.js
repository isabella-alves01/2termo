const { carregarDados } = require("./aula1"); //(importa outro arquivo)

function gerarRelatorioStatus(maquinas) {
    console.log("===RELATORIO DO SUPERVISOR ===");

    console.log(`Total de maquinas cadastradas: ${maquinas.length}`) //(Mostra o total de maquinas cadastradas)

//Aplicação de Filtro por status

const emManuntencao = maquinas.filter((m) => m.status === "manuntencao") //(filter() para separar as máquinas que estão em manutenção)
console.log(`Maquinas em manutencao (${emManuntencao.length})`);
emManuntencao.forEach((m) => console.log (`- ID ${m.id}: ${m.nome}`)); //(forEach()para separar as máquinas que estão em manutenção)

//Por setor
const setorUsinagem = maquinas.filter((m) => m.setor === 'Usinagem'); //(filter() para separar as máquinas que estão em manutenção)
console.log(`Maquinas no setor de Usinagem: ${setorUsinagem.length}`);

}

//Teste
const lista = carregarDados();
gerarRelatorioStatus(lista); //(gera relatorio do Status)

// RESUMO

// Esse código serve para gerar um relatório das máquinas cadastradas no sistema, facilitando o acompanhamento pelo supervisor. Ele carrega os dados do arquivo aula1, conta o total de máquinas cadastradas e utiliza o método .filter() para separar as máquinas que estão em manutenção e as que pertencem ao setor de Usinagem. Depois, utiliza .forEach() filter() para separar as máquinas que estão em manutenção.

