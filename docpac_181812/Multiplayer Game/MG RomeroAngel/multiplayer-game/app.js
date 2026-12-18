socket.emit('Player1'); {
    console.log("This Is A Player")
}
socket.emit('Player2');


setInterval(() => {
    io.sockets.emit('state', gameState);
}, 1000 / 60);