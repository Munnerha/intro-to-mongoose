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
  const todosData = [
  {
    text: "BORING",
    isComplete: false,
  },
  {
    text: "meow",
    isComplete: false,
  } ,
  {
    text: "cat",
    isComplete: false,
  } ,
  {
    text: "dog",
    isComplete: false,
  } ,
  {
    text: "lion",
    isComplete: false,
  }
];
const newTodo= await Todo.insertMany(todosData);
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
app.get('/:id' , async (req,res) => {
  try {
 const id=req.params.id;
 const todo=await Todo.findById(id); //we use this instead of creating a complex loop
  } catch (error) {
    console.log("The error is ", error.message);
  }
});
app.get('/:id/edit' , async (req,res) => {
  try {
 const id=req.params.id;
 const payload= {
  text:`Learn JS ${Math.ceil(Math.random()*10)}`,
  isComplete: !!(Math.ceil(Math.random()*10)%2),
 }
 const UpdateTodo=await Todo.findByIdAndUpdate(id,payload, {new: true}); //we use this instead of creating a complex loop
 res.send(UpdateTodo);
} catch (error) {
    console.log("The error is ", error.message);
  }
});

app.get('/:id/search', async (req, res) => {
    const todo = await Todo.findOne({'subTasks.text': req.query.text})
  });
  
app.get('/:id/delete' , async (req,res) => {
  try {
 const id=req.params.id;
 await Todo.findByIdAndDelete(id);
 res.send({id: `${id}: deleted`});
} catch (error) {
    console.log("The error is ", error.message);
  }
});
app.get('/:id/add-subtask' , async (req,res) => {
try {
 const todo= await Todo.findById(req.params.id);
 const newSubTask= {
  text:"Please work",
  isComplete:false,
 };
 todo.subTask.push(newSubTask);
 await todo.save();
} catch(err) {
  console.log("The error is ", err);
}
});
app.get('/:id/subtasks/:subtaskId', async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  const subtask = todo.subTasks.id(req.params.subtaskId);
  // .id() is Mongoose's built-in helper for finding a subdocument by _id

   res.send(subtask);
});

app.get('/:id/subtasks/:subtaskId/delete', async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  const subtask = todo.subTasks.pull(req.params.subtaskId);
  
  await todo.save();

  res.send(todo);
});

app.get('/:id/subtasks/:subtaskId/update', async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  const subtask = todo.subTasks.pull(req.params.subtaskId);
  subtask.text = "I changed it";
  subtask.isComplete = false;
  await todo.save();

  res.send(todo);
});

  

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});