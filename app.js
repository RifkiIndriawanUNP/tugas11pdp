const express = require('express')
const dotenv = require('dotenv')
const bodyParser = require('body-parser')
const logger = require('./middleware/logger')
const auth = require('./middleware/userAuth')
const userRoute = require('./routes/userRoute')

dotenv.config()

const app = express()

app.use(bodyParser.json())
app.use(logger)
app.use(auth)
app.use('/api/books', userRoute)

const PORT = process.env.port

app.listen(PORT, () =>{
    console.log(`http://localhost:${PORT}/api/books`);
})