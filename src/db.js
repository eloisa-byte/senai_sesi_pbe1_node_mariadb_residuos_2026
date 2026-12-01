const mysql = require('mysql2');

const conexao = mysql.createConnection({
    host: 'localhost',
    user: 'root',       
    password: '',       
    database: 'gestao_residuos'
});

conexao.connect((err) => {
    if (err) {
        console.error('Erro ao conectar no banco de dados:', err);
    } else {
        console.log('Banco de dados MariaDB conectado com sucesso!');
    }
});

module.exports = conexao;
