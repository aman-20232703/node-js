const e = require('express')
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/blog', (req, res) => {
  res.send('Hello blog!')
})

app.get('/blog/:slug', (req, res) => {

    // console.log(req.params);
    // console.log(req.query);
    console.log(req)
    res.send(`Hello ${req.params.slug}!`)
})
// console.log(express)
// 

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})