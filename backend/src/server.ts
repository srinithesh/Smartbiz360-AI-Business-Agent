import http from 'http';
import app from './app';
import config from './config';
import { initWebSocket } from './services/websocket.service';

const server = http.createServer(app);

// Initialize WebSocket Server
initWebSocket(server);

const PORT = config.port;

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
