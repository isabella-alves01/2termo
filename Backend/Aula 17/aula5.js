const { carregarDados } = require("./aula1"); 
const { salvarDados } = require("./aula4"); 

function adicionarMaquinaComValidacao(novaMaquina) {
    const maquinas = carregarDados();

    const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id);

    if (idJaExiste) {
        console.error(`[Erro] Operacao cancelada. Ja existe maquina com ID ${novaMaquina.id}`);
        return false;
    }

    maquinas.push(novaMaquina);
    salvarDados(maquinas);
    console.log(`[SUCESSO] Maquina ${novaMaquina.nome} adicionada com sucesso!`);
    return true;
}

adicionarMaquinaComValidacao({id: 1, nome: "Torno", setor: "Usinagem", status: "operacional"}); // Deve falhar
adicionarMaquinaComValidacao({id: 5, nome: "Guilhotina", setor: "Corte", status: "operacional"}); // Deve salvar