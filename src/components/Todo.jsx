import {useState} from "react"
// import TodoItem from "./TodoItem";
import Footer from "./Footer";
import Form from"./Form";
import Todolist from"./Todolist";

export default function Todo(){
    // const[todo,setTodo]=useState("");
    const[todos,setTodos]=useState([]);
    const completedTodos=todos.filter((todo)=>todo.done).length
    const totalTodos=todos.length
    return(<div>
        <Form todos={todos} setTodos={setTodos}/>
        <Todolist todos={todos} setTodos={setTodos}/>
        <Footer completedTodos={completedTodos} totalTodos={totalTodos}/>
        {/* <h1>{completedTodos}</h1> */}
        {/* {console.log(todos)} */}
        {/* {todos.map((item)=>(
            <TodoItem key={item} item={item}/>
                    )) } */}
    </div>  
       
    );
}