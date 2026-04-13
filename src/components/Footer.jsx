import styles from "./Footer.module.css";

export default function({completedTodos,totalTodos}){
    return(
        <div className={styles.footer}>
            <span className={styles.item} >Completed: {completedTodos}</span>
            <span className={styles.item}>Total: {totalTodos}</span>

        </div>
    )
}