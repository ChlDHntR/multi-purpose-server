//import
const express = require('express')
const cors = require('cors')

//default
const app = express()
const port = 3001

//Middlewares
app.use(cors())
app.use(express.static('public')) /* static serves */



//request handlers
app.listen(port, () => {
    console.log(`server is running on port: ${port}`)
})

app.get('/lol', (req, res) => {
    res.send(`<h1> server is running on port: ${port} </h1>`)
})

app.get('/list', (req, res) => {
    res.json([1,2,3,4,5,6,7,8,9])
    //console.log(res)
})