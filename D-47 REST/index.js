const express = require('express')
const app = express()
app.use(express.urlencoded({extended:true}))
app.get('/tacos', (req, res) => {
    res.send("GET /tacos Respond")
})
app.post('/tacos', (req, res) => {
    const {madeby, size} = req.body;
    res.send(`POST ${madeby} ${size}`)
})
app.listen(3000, () => {
    console.log("ON PORT 3000!")
})