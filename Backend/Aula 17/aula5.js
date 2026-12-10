
const { carregarDados } = require("./aula1");


function adicionarMaquinaComValidacao(novaMaquina) {
    const maquinas = carregarDados;

//Varificar se existe o mesmo ID:
const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id);

if (idJaExiste) {
    console.error(`[Erro] Operacao cancelada: Já existe uma máquina com o ID ${novaMaquina.id}.`)
}
maquinas.push(novaMaquina);
salvarMaquinas(maquinas);
console.log(`[SUCESSO] Maquina'${novaMaquina.nome}' adiciona com sucesso!`);
return true;
}

//Teste de gravação

adicionarMaquinaComValidacao({id: 1, nome: "Torno", setor:"Usinagem", status: "operacional"}); //Deve Falhar
adicionarMaquinaComValidacao({id: 5, nome: "Guilhotina Hidraulica", setor: "Corte", status: "operacional"}); //Deve salvar 
