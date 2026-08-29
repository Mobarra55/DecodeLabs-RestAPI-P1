const express = require('express'); //const is a keyword and its value never changed.

const app = express();
app.use(express.json());

//This is a get route block for request and response

app.get('/', (req, res) =>{
    res.send('Server is running!');
});

//new get routee
app.get('/users', (req,res)=>{
    res.json([
        {id: 1, name:"Mobarra", course:"Backend Development"},
        {id: 2, name: "Mahroosh", course: "Frontend Development" }
    ]);

});

app.post('/users', (req, res) =>{
    console.log(req.body); 
    res.status(201).send('User received!');
});

//404 error handler
app.use((req, res)=>{
    res.status(404).json({message: "Route not found"});
});


//in that way server listen requests

app.listen(3000, ()=>{
    console.log('Server running on http://localhost:3000');
});