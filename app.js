const express = require('express')
const app = express()
const port = 5000

app.get('/', (req, res) => {
  res.send('Hello World! Welcome to EC2 Environment')
})

app.listen(port, () => {
  console.log(`Backedn is listening on port ${port}`)
})
