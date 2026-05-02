import { Header } from "../components/header/Header";
import { Footer } from "../components/footer/Footer";
import { useContext } from "react";
import { AppContext } from "../App";
import { AsteroidCardContainer } from "../components/asteroid-card/AsteroidCardContainer";

export const DestroymentPage = () => {
    const { destroyList } = useContext(AppContext);
    const emptyState = <div>Список астероидов для уничтожения пуст</div>;

    return (
        <div>
            <Header />
            <div>
                <h2>Уничтожение астероидов</h2>
                {destroyList.length === 0 ? (
                    emptyState
                ) : (
                    destroyList.map((item) => ( <AsteroidCardContainer key={item.id} {...item} isKilometers={true} /> ))
                )}
            </div>
            <Footer />
        </div>
    );
};