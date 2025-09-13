const hppt = require('http');

const server = hppt.createServer((req, res) => {
  res.end(
    `Docker rodando Node.js com sucesso! - Author: ${process.env.AUTHOR} - Version: ${process.env.VERSION}`
  );
});

server.listen(3000);
