import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Header } from "../components/header/Header";
import { Footer } from "../components/footer/Footer";
import { AsteroidController } from "../AsteroidController";
import styles from "./AsteroidPage.module.css";

export const AsteroidPage = () => {
    const { id } = useParams();
    const [asteroid, setAsteroid] = useState(null);

    useEffect(() => {
        if (id) {
            AsteroidController.getAsteroidById(id)
                .then(setAsteroid)
                .catch(err => console.error(err));
        }
    }, [id]);

    if (!asteroid) return null;

    return (
        <>
            <Header />
            <main className={styles.container}>
                <h1 className={styles.title}>{asteroid.name}</h1>
                
                <section className={styles.section}>
                    <p><strong>ID:</strong> {asteroid.id}</p>
                    <p>
                        <strong>Опасность:</strong>{" "}
                        <span className={asteroid.isDanger ? styles.danger : styles.safe}>
                            {asteroid.isDanger ? "Опасен" : "Безопасен"}
                        </span>
                    </p>
                    <p><strong>Диаметр:</strong> {asteroid.diameter} м</p>
                </section>

                <h2 className={styles.title}>Приближения</h2>
                
                {asteroid.approaches.map((a, idx) => (
                    <article key={idx} className={styles.approach}>
                        <p><strong>Дата:</strong> {a.close_approach_date}</p>
                        <p><strong>Полная дата:</strong> {a.close_approach_date_full}</p>
                        <p><strong>Дистанция:</strong> {parseFloat(a.miss_distance.kilometers).toFixed(2)} км</p>
                        <p><strong>Скорость:</strong> {parseFloat(a.relative_velocity.kilometers_per_hour).toFixed(0)} км/ч</p>
                        <p><strong>Орбита:</strong> {a.orbiting_body}</p>
                    </article>
                ))}
            </main>
            <Footer />
        </>
    );
};