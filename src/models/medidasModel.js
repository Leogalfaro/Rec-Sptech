var database = require("../database/config");

function listarQtds() {
    
   var instrucaoSql = `
          SELECT genero.nome, SUM(qtd_estoque) AS qtd_estoque FROM livro 
	JOIN genero ON fkGenero = genero.id GROUP BY nome;
      `;
      console.log("Executando a instrução SQL: \n" + instrucaoSql);
      return database.executar(instrucaoSql);
}

function listarMaiorGenero() {
    var instrucaoSql = `SELECT genero.nome, SUM(qtd_estoque) AS qtd_estoque FROM livro 
	JOIN genero ON fkGenero = genero.id GROUP BY nome ORDER BY qtd_estoque DESC LIMIT 1;`

     console.log("Executando a instrução SQL: \n" + instrucaoSql);
      return database.executar(instrucaoSql);
}

function listarAutores() {
    var instrucaoSql = `SELECT autor.nome AS Autor, SUM(precoCompra) AS preco_de_compra FROM livro 
	JOIN autor ON fkAutor = autor.id GROUP BY autor.nome ORDER BY preco_de_compra DESC LIMIT 3;`

     console.log("Executando a instrução SQL: \n" + instrucaoSql);
      return database.executar(instrucaoSql);
}
module.exports = {
    listarQtds,
    listarMaiorGenero,
    listarAutores
}