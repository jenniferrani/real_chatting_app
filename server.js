const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const cors = require("cors");
const Message = require("./models/Message");

const app = express();
const server = http.createServer(app);

app.use(cors());

const io = new Server(server, {
  cors: {
    origin: "*",
  }
});

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/chat_db")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Socket.IO
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Send old messages
  Message.find().then(messages => {
    socket.emit("previousMessages", messages);
  });

  socket.on("sendMessage", async (data) => {
    const newMessage = new Message(data);
    await newMessage.save();

    io.emit("receiveMessage", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});
