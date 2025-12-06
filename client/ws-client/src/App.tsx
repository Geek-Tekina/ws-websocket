import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [socket, setSocket] = useState<null | WebSocket>(null);
  const [messages, setMessages] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState<string>("");

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:8080");
    socket.onopen = () => {
      console.log(" New WS socket Connected");
      console.log(socket);
      setSocket(socket);
    };

    socket.onmessage = (message) => {
      console.log("Incoming message >>>>>", message.data);
      setMessages((prevMessages) => [...prevMessages, message.data]);
    };
    // clean up code
    return () => {
      socket.close();
    };
  }, []);

  if (!socket) {
    return <div>Connecting to Web Socket server...</div>;
  }

  return (
    <>
      <div>
        Messages
        <ul>
          {messages.map((message, index) => (
            <li key={index}>{message}</li>
          ))}
        </ul>
      </div>
      <div>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button
          onClick={() => {
            socket.send(inputValue);
            setInputValue("");
          }}
        >
          Send
        </button>
      </div>
    </>
  );
}

export default App;
