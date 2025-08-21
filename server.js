const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 3000 });

const clients = new Set();

wss.on('connection', (ws) => {
    clients.add(ws);
    console.log('Novo cliente conectado');

    ws.on('message', (message) => {
        console.log('Mensagem recebida:', message.toString());
        // Transmite para todos os clientes conectados, exceto o remetente
        for (const client of clients) {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(message.toString());
            }
        }
    });

    ws.on('close', () => {
        clients.delete(ws);
        console.log('Cliente desconectado');
    });
});

console.log('Servidor WebSocket rodando na porta 3000');