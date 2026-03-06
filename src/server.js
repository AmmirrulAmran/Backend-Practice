// //Create and start the server
// npm install express
// npm install nodemon --save-dev

const express = require("express"); //import the express module

const app = express(); //create an instance of the express application

//define routes at the x section of the code
app.get("/hello", (req, res) => {

    res.json({ message: "Hello, World!" }); //send a JSON response with a message
    
})


//http://localhost:5000/__x___

const PORT = 5000;


const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}); //start the server and listen on the specified port

//GET, POST, PUT, DELETE
