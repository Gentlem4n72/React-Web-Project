import styles from "./AsteroidFilters.module.css";

export const AsteroidFilters = ({
    isOnlyDanger,
    setIsOnlyDanger,
    isKilometers,
    setIsKilometers
}) => {
    return (
        <div className={styles.container}>
            <div>
                <input type="checkbox" id="dangerous-filter" checked={isOnlyDanger} onChange={(e) => setIsOnlyDanger(e.target.checked)} />
                <label htmlFor="dangerous-filter">Показать только опасные </label>
            </div>

            <div>
                Расстояние {" "}
                <span className={isKilometers ? styles.selected : styles.option} onClick={() => setIsKilometers(true)} >
                    в километрах
                </span> {", "}
                <span
                    className={!isKilometers ? styles.selected : styles.option} onClick={() => setIsKilometers(false)} >
                    в дистанциях до Луны
                </span>
            </div>
        </div>
    );
};