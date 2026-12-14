
require('dotenv').config();

const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  // Permite a recuperação da chave pública
  // para a conexão local de desenvolvimento.
  allowPublicKeyRetrieval: true
});

connection.connect((err) => {
  if (err) {
    console.error('Erro ao conectar ao MySQL:', err.message);
    return;
  }

  console.log('Conectado ao banco de dados MySQL!');
});

module.exports = connection;
