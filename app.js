const express = require('express');
const  http  = require('http');
const { join } = require('node:path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.get('/', (req, res) => {
  res.sendFile(join(__dirname, 'Views','index.html'));
});

io.on('connection', (socket) => {
  console.log('a user connected',socket.id);
  socket.on("chat-message",(message)=>{
    console.log("user",socket.id,"say",message) ;
    io.emit("chat-message",{userId:socket.id,message});
  })
});

server.listen(3000, () => {
  console.log('server running at http://localhost:3000');
});