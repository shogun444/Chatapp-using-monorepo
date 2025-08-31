import ws, { WebSocketServer } from 'ws'

const wss = new WebSocketServer({port :8080})

wss.on('connection',(ws)=>{
  ws.send('connection eshtablished')

  ws.on('message',(data) =>
    {
    
    const msg = data.toString()
    ws.send(msg)
  })
})