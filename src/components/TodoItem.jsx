import styles from"./todoitem.module.css";
export default function TodoItem({item,todos,setTodos}){
    function handleDelete(item){
        console.log("Delete button clicked for item",item);
        setTodos(todos.filter((todo)=>todo!==item));
        // todos.filter((todo)=>todo!==item)
    }
    function handleClick(name){
        // console.log("Item text clicked",name);
        // const newArray=todos.map((todo)=>
        //     todo.name===name?{...todo,done:!todo.done}:todo
        // )
        setTodos(todos.map((todo)=>
            todo.name===name?{...todo,done:!todo.done}:todo))
        // console.log(todos)

    }
    const className=item.done?styles.completed:""
    return (
    <div className={styles.item}>
        <div className={styles.itemname}>
            <span className={className} onClick={()=>handleClick(item.name)}>{item.name}</span>
            <span>
            <button onClick={()=>handleDelete(item)} className={styles.deletebutton}>x</button>
        </span>
        </div>
        
        <hr className={styles.line}/>

    </div>
    );
}