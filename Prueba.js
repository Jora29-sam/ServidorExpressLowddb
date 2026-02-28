// app.js - Servidor HTTP básico
const http = require("http");
const server = http.createServer((req, res) => {
  // Configurar headers de respuesta
  res.writeHead(200, { 
    "Content-Type": "text/plain; charset=utf-8" 
  });
  
  // Enviar respuesta
  res.end("Servidor Node.js funcionando \n");
});
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT}`);
});