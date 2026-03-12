import { useState,useEffect } from 'react'
import './App.css'
import ToDoItem from './components/ToDoItem'
import DoLater from './components/DoLater'
import Complete from './components/Complete'
import Add from './assets/add.svg'
import LightTheme from './assets/light_mode.svg'
import DarkTheme from './assets/dark_mode.svg'

function App() {

  // const [theme,setTheme] = useState("light");

  // function toggleTheme(){
  //   setTheme(theme === "light" ? "dark" : "light");
  // }

  const [todos,setTodos] = useState([]);
  const [done,setDone] = useState([]);
  const [dolater,setDoLater] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem("todos"));
    const storedDone = JSON.parse(localStorage.getItem("done"));
    const storedDoLater = JSON.parse(localStorage.getItem("dolater"));

    if (storedTodos) setTodos(storedTodos);
    if (storedDone) setDone(storedDone);
    if (storedDoLater) setDoLater(storedDoLater);
  },[]);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  },[todos]);

  useEffect(() => {
    localStorage.setItem("done", JSON.stringify(done));
  },[done]);

  useEffect(() => {
    localStorage.setItem("dolater", JSON.stringify(dolater));
  },[dolater]);

  function addTodo(){
    if (input.trim() === "") return;

    setTodos([...todos, input]);
    setInput("");
  }

  function markDone(todo){
    setDone([...done,todo]);
    setTodos(todos.filter(t => t !== todo));
  }

  function markDoLater(todo){
    setDoLater([...dolater,todo]);
    setTodos(todos.filter(t => t !== todo));
  }

  function markDoNow(todo){
    setTodos([...todos,todo]);
    setDoLater(dolater.filter(t => t !== todo));
  }

  function deleteTodo(todo){
    setTodos(todos.filter(t => t !== todo));
  }

  function deleteDolater(todo){
    setDoLater(dolater.filter(t => t !== todo));
  }

  function deleteDone(todo){
    setDone(done.filter(t => t !== todo));
  }

  return(
    <div className='app'>
      <div>
        <h1>To Do Tracker</h1>
        {/* <button onClick={toggleTheme}>
          <img
            src={theme === "dark" ? LightTheme : DarkTheme}
            alt={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          />
        </button> */}
      </div>

      <div className='input-section'>
        <input
          type='text'
          placeholder='Enter To Do'
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        
        <button onClick={addTodo}><img src={Add} className='image' alt='Add'/></button>
      </div>
      
      <h2>To Dos</h2>
      {todos.map((todos,index)=>(
        <ToDoItem
          key={index}
          text={todos}
          onDone={()=>markDone(todos)}
          onLater={()=>markDoLater(todos)}
          onDelete={()=>deleteTodo(todos)}
        />
      ))}

      <h2>Do Later</h2>
      {dolater.map((todos,index)=>(
        <DoLater
          key={index}
          text={todos}
          onNow={()=>markDoNow(todos)}
          onDelete={()=>deleteDolater(todos)}
        />
      ))}

      <h2>Done</h2>
      {done.map((todos,index)=>(
        <Complete
          key={index}
          text={todos}
          onDelete={()=>deleteDone(todos)}
        />
      ))}

    </div>
  )
}

export default App
