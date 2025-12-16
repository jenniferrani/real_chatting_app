import React, { useEffect, useState } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

function Chat() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    socket.on("previousMessages", (msgs) => {
      setMessages(msgs);
    });

    socket.on("receiveMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });
  }, []);

  const sendMessage = () => {
    if (message !== "") {
      socket.emit("sendMessage", {
        username,
        message,
      });
      setMessage("");
    }
  };

  if (!joined) {
    return (
      <div>
        <h2>Join Chat</h2>
        <input
          placeholder="Enter username"
          onChange={(e) => setUsername(e.target.value)}
        />
        <button onClick={() => setJoined(true)}>Join</button>
      </div>
    );
  }

  return (
    <div>
      <h2>Real-Time Chat</h2>

      <div style={{ height: "300px", overflowY: "scroll" }}>
        {messages.map((msg, index) => (
          <p key={index}>
            <b>{msg.username}:</b> {msg.message}
          </p>
        ))}
      </div>

      <input
        value={message}
        placeholder="Type message"
        onChange={(e) => setMessage(e.target.value)}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default Chat;
