import styles from "./loading.module.css"
export default function Loading(){
    return(
        <main className={styles.container}>
            <div className={styles.spinner}></div>
            <h1>Stundent is loading</h1>
            <p>Please wait...</p>
        </main>
    );
}