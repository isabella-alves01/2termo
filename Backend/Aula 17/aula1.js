const fs = require('node:fs');
const path = require("node:path");

const caminho = path.join(__dirname, 'maquinas.json');

function carregarDados() {
    try {    
        if (!fs.existsSync(caminho)) {
            console.warn("aviso: 'maquinas.json' nao encontrado. Iniciando lista vazia.");
            return [];
        }
        const texto = fs.readFileSync(caminho, 'utf-8');

        if (!texto.trim()) {
            return [];
        }
        return JSON.parse(texto);
    } catch (erro) {
        console.error("Erro critico ao carregar dados:", erro.message);
        return [];
    }
}

const dados = carregarDados();
console.log("maquinas carregadas com sucesso:", dados.length);

module.exports = {
    carregarDados
}


// RESUMO FEITO DURANTE A EXPLIÇÃO DO PROFESSOR, PARA COMPREENDER MELHOR-----------------------------------------

// Esse código foi desenvolvido em JavaScript utilizando Node.js. Sua principal função é localizar o arquivo maquinas.json, ler as informações armazenadas nele e carregar os dados para que possam ser utilizados em outras partes do sistema.
    // Esse sistema serve para gerenciar e armazenar informações das máquinas, permitindo que os dados sejam carregados e utilizados em diferentes partes do projeto. O código utiliza o módulo fs para acessar e ler arquivos, o path para localizar o arquivo maquinas.json e o JSON.parse() para transformar as informações em dados que o JavaScript consegue interpretar. Também utiliza try e catch para identificar e tratar possíveis erros, evitando que o sistema pare de funcionar. Por fim, a função module.exports permite compartilhar os dados com outros arquivos do projeto.

// Imagine que você tenha um sistema para controlar máquinas de uma empresa. Em vez de precisar cadastrar todas as máquinas novamente sempre que abrir o sistema, você pode guardar essas informações em um arquivo chamado maquinas.json e carregá-las quando necessário.

// - fs: módulo responsável por acessar, ler e manipular arquivos.
// - path: organiza os caminhos para localizar arquivos.
// - __dirname: identifica a pasta onde o arquivo JavaScript está localizado.
// - path.join(): junta os caminhos corretamente.
// - carregarDados(): função responsável por carregar as informações das máquinas.
// - try e catch: tentam executar o código e tratam possíveis erros.
// - fs.existsSync(): verifica se o arquivo existe.
// - console.warn(): exibe avisos no terminal.
// - return []: retorna uma lista vazia.
// - fs.readFileSync(): realiza a leitura do arquivo.
// - utf-8: permite interpretar corretamente os caracteres do texto.
// - trim(): remove espaços em branco das extremidades do texto.
// - JSON.parse(): transforma o texto JSON em objetos JavaScript.
// - console.error(): mostra mensagens de erro.
// - console.log(): exibe informações no terminal.
// - dados.length: informa quantas máquinas foram carregadas.
// - module.exports: permite utilizar a função em outros arquivos.
