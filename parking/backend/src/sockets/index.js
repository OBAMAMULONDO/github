const { Server } = require('socket.io');
let io = null;

exports.initSocket = (server) => {
  io = new Server(server, {
    cors: { origin: process.env.CLIENT_URL || '*', credentials: true },
  });
  io.on('connection', (socket) => {
    console.log('socket connected', socket.id);
    socket.on('disconnect', () => console.log('socket disconnected', socket.id));
  });
  return io;
};

exports.getIO = () => io;
