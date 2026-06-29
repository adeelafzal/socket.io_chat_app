const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

io.on("connection", (socket) => {

    console.log(`User Connected : ${socket.id}`);

    socket.on("join", (username) => {

        socket.username = username;

        console.log(`${username} joined`);

        io.emit("message", {
            user: "System",
            text: `${username} joined the chat`
        });

    });

    socket.on("chatMessage", (message) => {

        io.emit("message", {
            user: socket.username,
            text: message
        });

    });

    socket.on("disconnect", () => {

        console.log(`${socket.username} disconnected`);

        io.emit("message", {
            user: "System",
            text: `${socket.username} left the chat`
        });

    });

});

const PORT = 8000;

server.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});