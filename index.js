require('dotenv').config()
const https = require("https");
const { WebSocketServer } = require("ws");
const fs = require('fs')
const { itmsEvent, ivmsEvent } = require('./data')

const server = https.createServer({
  key: fs.readFileSync("./certs/key.pem"),
  cert: fs.readFileSync("./certs/cert.pem"),
});

/* ITMS */
const itmsWss = new WebSocketServer({
  noServer: true,
  perMessageDeflate: true, 
});

/* IVMS */
const ivmsWss = new WebSocketServer({
  noServer: true,
  perMessageDeflate: true, // 👈 REQUIRED
});

/* Upgrade routing */
server.on("upgrade", (req, socket, head) => {
  const { url } = req;

  if (url === "/ws/event/itms") {
    itmsWss.handleUpgrade(req, socket, head, (ws) => {
      itmsWss.emit("connection", ws, req);
    });
  } else if (url === "/ws/event/ivms") {
    ivmsWss.handleUpgrade(req, socket, head, (ws) => {
      ivmsWss.emit("connection", ws, req);
    });
  } else {
    socket.destroy();
  }
});

/* Listeners */
itmsWss.on("connection", (ws, req) => {
  console.log("ITMS connected");
});

ivmsWss.on("connection", (ws, req) => {
  console.log("IVMS connected");
});

server.listen(5002, "0.0.0.0", () => {
  console.log("WS running:");
  console.log(" wss://localhost:5002/ws/event/itms");
  console.log(" wss://localhost:5002/ws/event/ivms");
});

function broadcast(wss, data) {
  const payload = JSON.stringify(data);

  wss.clients.forEach((client) => {
    if (client.readyState === client.OPEN) {
      // backpressure protection
      if (client.bufferedAmount < 1024 * 1024) {
        client.send(payload);
      }
    }
  });
}

const eventNumber = Number(process.env.NUMBER_OF_EVENT_PER_SECOND || '15')

const ivmsEvtCount = Math.floor(eventNumber / 3)
const itmsEvtCount = eventNumber - ivmsEvtCount
console.log('====>>>> Number of event per second per connection is ', eventNumber, ' ITMS - ', itmsEvtCount, ' IVMS - ', ivmsEvtCount)

setInterval(() => {
  broadcast(itmsWss, itmsEvent);
}, 1000 / itmsEvtCount);

setInterval(() => {
  broadcast(ivmsWss, ivmsEvent);
}, 1000 / ivmsEvtCount);

// 15 events per second to each client
// so if client is 20 event per second is 300
// so if client is 30 event per second is 450
// so if client is 40 event per second is 600

// 30 events per second to each client
// so if client is 20 event per second is 600
// so if client is 30 event per second is 900
// so if client is 40 event per second is 1200

// 50 events per second to each client
// so if client is 20 event per second is 1000
// so if client is 30 event per second is 900
// so if client is 40 event per second is 1200
