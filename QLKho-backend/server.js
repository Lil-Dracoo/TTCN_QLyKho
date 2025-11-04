const express = require('express')
const app = express()
const port = 8080

app.get('/', (req, res) => {
  res.send('Hello World! Toi là Cường')
})

app.get('/abc', (req, res) => {
  res.send('Hello World! áđâsToi là Cường')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})