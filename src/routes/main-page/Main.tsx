import { useSelector } from 'react-redux';
import '../../App.css';
import BurgerConstructor from '../../components/BurgerConstructor';
import BurgerIngredients from '../../components/BurgerIngredients';
import Modal from '../../components/Modal';
import { RootState } from '../../redux/store';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

const Main = () => {
    const isOpen = useSelector((state: RootState) => state.modal.isOpen);
    return (
        <>
            <DndProvider backend={HTML5Backend}>
                <main className="app-main">
                    <div className="app-left-column">
                        <BurgerIngredients />
                    </div>
                    <div className="app-right-column">
                        <BurgerConstructor />
                    </div>
                </main>
            </DndProvider>
            {isOpen && <Modal />}
        </>
    );
};

export default Main;
