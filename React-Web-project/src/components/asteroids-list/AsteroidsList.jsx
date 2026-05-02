import styles from './AsteroidsList.module.css';
import { useEffect, useState, useContext } from "react";
import { AsteroidFilters } from "../asteroid-filters/AsteroidFilters";
import { AsteroidController } from "../../AsteroidController";
import { AppContext } from "../../App";
import { AsteroidCardContainer } from "../asteroid-card/AsteroidCardContainer";

export const AsteroidsList = () => {
    const [isOnlyDanger, setIsOnlyDanger] = useState(false);
    const [isKilometers, setIsKilometers] = useState(true);
    const { asteroids, setAsteroids, destroyList } = useContext(AppContext);

    const listToRender = isOnlyDanger
        ? asteroids.filter((it) => it.isDanger)
        : asteroids;
    const emptyMessage = isOnlyDanger ? "Опасных астероидов не обнаружено" : "Список астероидов пуст";
    
    useEffect(() => {
        AsteroidController.getAsteroids().then(result => {
            setAsteroids(result);
        });
    }, [setAsteroids]);
    
    return (
        <div>
            <AsteroidFilters isOnlyDanger={isOnlyDanger} setIsOnlyDanger={setIsOnlyDanger} isKilometers={isKilometers} setIsKilometers={setIsKilometers} />
            {listToRender.length === 0 ? (
                <div>{emptyMessage}</div>
            ) : (
                listToRender.map((it) => (
                    <AsteroidCardContainer key={it.id} {...it} isKilometers={isKilometers} />
                ))
            )}
        </div>
    );
};