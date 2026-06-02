require('dotenv').config();
const http = require('http');
const app = require('./app');
const { initSocket } = require('./sockets');
const { startReservationExpiryJob } = require('./utils/cronJobs');

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

initSocket(server);
startReservationExpiryJob();

server.listen(PORT, () => {
  console.log(`🅿️  Parking API running on port ${PORT}`);
});
