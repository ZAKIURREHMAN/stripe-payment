const express = require('express')
require('dotenv').config()
const cors = require('cors')

const app = express()
const PORT= process.env.PORT
app.use(express.urlencoded({ extended: true }));

app.use(express.json())
app.use(cors())
app.get('/', (req, res) => {
  res.send('Server is working!');
});

app.use('/stripe',require('./routes/strip_routes'))


app.listen(PORT,()=>{
    console.log(`Server is the running in this port ${PORT} `)
})