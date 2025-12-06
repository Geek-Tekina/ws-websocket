// src/index.ts
import express, { Request, Response } from "express";
import { WebSocketServer, WebSocket } from "ws";

const app = express();

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World");
});

let userCount : number = 0;
const httpServer = app.listen(8080, () => {
  console.log(
    new Date(Date.now()).toLocaleString(),
    "Server is up on port 8080"
  );
});

// Create WebSocket server attached to Express HTTP server
const wss = new WebSocketServer({ server: httpServer });

wss.on("connection", (ws: WebSocket) => {
  userCount += 1;
  console.log(`New WebSocket client connected \n User connected to ws connection : ${userCount}`);

  ws.on("error", (err)=> console.error(err)); // event register for error

  /**
   * Here all the complex operations are called, inside event register for incoming message
   * Say - sendToAllClient(data) fnc is called
   * Say - sendToLogger(data) or sendToDb(data) is called
   * @isBinary - tells if the data is binary or text format (it is needed, else [object blob] error can be seen)
   * @data - incoming message
   */
  ws.on("message", (data, isBinary) => { //  event register for incoming message
    // Broadcast to all connected clients
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data, { binary: isBinary });
      }
    });
  });

  ws.on('close', function close() {
  userCount -= 1;
  console.log('disconnected');
});
  ws.send("Hello from the server 👋"); // as soon as the user connects, send them a hello
});
