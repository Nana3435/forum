require("dotenv").config()
const express = require('express');
const app = express();
const port = 5500

const cors = require('cors')
app.use(cors())


// db connection
const dbConnection = require("./db/dbConfig")

// user router middleware file
const userRouters = require("./routes/userRoutes")
// Authentication middleware file
const authMiddleware = require('./middleware/authMiddleware')

// questions middleware
const questionsRouters = require("./routes/questionRoutes") 

// json middleware to extract json data 
app.use(express.json());


// user routes missleware
app.use("/api/users", userRouters)

// questions routes middleware
app.use("/api/questions",authMiddleware,questionsRouters)
// answer route middleware

async function start () {
try {
    const result = await dbConnection.execute("select 'test' ")
    app.listen(port)
    console.log("database connection established")
    console.log(`listening on ${port}`)
} catch (error) {
   console.log(error.message) 
}
}

start ();





