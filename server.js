require('dotenv').config();
const express = require('express');
const morgan = require('morgan');

const app = express();

app.use(morgan('dev'));

const mongoose = require('mongoose');
const Todo = require('./todo');

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on("connected", () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

app.get('/home', (req, res) => {
  res.send('<h1>Hello World</h1>');
});
app.get('/create-todo', async (req,res) => {
try { 
  const todoData= {
text:"BORING",
isComplete:false,
};
const newTodo= await Todo.create(todoData);
res.send(newTodo);
 } catch(error) {
  console.log("The error is ", error.message);
}
});
app.get('/todos' , async (req,res) => {
  try {
  const allTodos= await Todo.find();
  res.send(allTodos);
  } catch (error) {
    console.log("The error is ", error.message);
  }
});
app.get('/nah' , async (req,res) => {
  try {
    let AllTodos=null;
  const isComplete=req.query.isComplete;
  if (isComplete===true) {
  const allTodos=await Todo.find( {
   isComplete:true,
  });
  } else {
   const allTodos=await Todo.find();
  }
  } catch (error) {
    console.log("The error is ", error.message);
  }
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});