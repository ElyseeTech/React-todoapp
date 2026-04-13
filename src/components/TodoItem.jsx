
import styles from "./TodoItem.module.css"


export default function TodoItem({item,todos, setTodos}){
    function handleDelete(item){
        console.log("deleted item", item);
        setTodos(todos.filter((todo)=> todo !==item));

    }
    function handleClick(name){
        const newSetTodos= todos.map((todo)=> todo.name ===name ? {...todo,done:!todo.done}: todo);
        setTodos(newSetTodos)
    }

        const classCompleted =item.done? styles.completed: "";

    return ( 
    <div className={styles.item}>
        <div className={styles.itemName}>
            <span className={classCompleted} onClick={()=>handleClick(item.name)}>{item.name}</span>
            <span>
                <button onClick={() =>handleDelete(item)} className={styles.deleteButton}>X</button>
            </span>
        </div>

       
        <hr className={styles.line}/>
    </div>
    );
    
}