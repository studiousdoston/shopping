const express = require('express')
const app = express()

//Tradition API GET 
app.get('/', (req, res) => {
  res.send('<h1>Hello World!</h1>')
})

// Rest API 
app.get('/rest', (req, res) => {
    res.json({"name": "Marco", "age":22, "group": "MIT"})
  })

app.listen(3000, () => {
  console.log(`Backend service is running on port 3000`)
})
