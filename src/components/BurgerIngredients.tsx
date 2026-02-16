import IngredienCard from '../UI/IngredientCard';
import './BurgerIngredients.css';
import { fetchIngredients } from '../redux/slices/ingredientsSlice';
import loader from '../images/3-dots-scale-white-36.svg';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../redux/store';
import { Scrollbars } from 'react-custom-scrollbars';
import { Tab } from '@ya.praktikum/react-developer-burger-ui-components';
import { FC, RefObject, useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';

type Status = 'bun' | 'sauce' | 'stuff';

interface ISection {
    type: Status;
    inView: boolean;
    ref: RefObject<HTMLHeadingElement | null>;
}

const BurgerIngredients: FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const data = useSelector(
        (state: RootState) => state.ingredients.ingredients
    );
    const isLoading = useSelector(
        (state: RootState) => state.ingredients.isLoading
    );

    const [active, setActive] = useState<Status>('bun');

    const scrollRef = useRef<Scrollbars>(null);
    const bunsRef = useRef<HTMLHeadingElement>(null);
    const stuffRef = useRef<HTMLHeadingElement>(null);
    const saucesRef = useRef<HTMLHeadingElement>(null);

    const { ref: bunsRefChange, inView: bunsInView } = useInView();
    const { ref: saucesRefChange, inView: saucesInView } = useInView();
    const { ref: stuffRefChange, inView: stuffInView } = useInView();

    const newActiveHandler = (value: Status): void => {
        setActive(value);
        let targetRef = null;
        if (value === 'bun') targetRef = bunsRef;
        if (value === 'stuff') targetRef = stuffRef;
        if (value === 'sauce') targetRef = saucesRef;

        if (targetRef?.current && scrollRef.current) {
            const scrollbars = scrollRef.current;
            // Получаем позицию элемента внутри scroll-контейнера
            const scrollTop = targetRef.current.offsetTop;
            scrollbars.scrollTop(scrollTop);
            // scrollbars.view.scrollTo({ top: scrollTop, behavior: 'smooth' });
        }
    };

    useEffect(() => {
        if (data.length === 0) {
            dispatch(fetchIngredients());
        }
    }, [dispatch]);

    useEffect(() => {
        const sections: ISection[] = [
            { type: 'bun', inView: bunsInView, ref: bunsRef },
            { type: 'sauce', inView: saucesInView, ref: saucesRef },
            { type: 'stuff', inView: stuffInView, ref: stuffRef },
        ];

        const activeSections = sections.filter(
            (section) => section.inView === true
        );

        if (activeSections.length === 0) return;

        if (activeSections.length === 1) setActive(activeSections[0].type);
        else {
            const centerY = window.innerHeight / 2;
            const distanceToCenter: {
                sectionType: Status;
                distance: number;
            }[] = [];
            activeSections.forEach((section) => {
                if (section.ref.current) {
                    const rect = section.ref.current.getBoundingClientRect();
                    const elementCenter = rect.top + rect.height / 2;
                    const distance = Math.abs(elementCenter - centerY);
                    const sectionType = section.type;
                    distanceToCenter.push({ sectionType, distance });
                }
            });
            distanceToCenter[0] > distanceToCenter[1]
                ? setActive(distanceToCenter[1].sectionType)
                : setActive(distanceToCenter[0].sectionType);
        }
    }, [bunsInView, stuffInView, saucesInView, isLoading]);

    const buns = data.filter((element) => element.type === 'bun');
    const stuff = data.filter((element) => element.type === 'main');
    const sauces = data.filter((element) => element.type === 'sauce');

    return (
        <div className="BI-main">
            <h1>Собери свой бургер</h1>
            <div className="tabs">
                <Tab
                    value="bun"
                    active={active === 'bun'}
                    onClick={() => {
                        newActiveHandler('bun');
                    }}
                >
                    Булочки
                </Tab>
                <Tab
                    value="stuff"
                    active={active === 'stuff'}
                    onClick={() => {
                        newActiveHandler('stuff');
                    }}
                >
                    Начинки
                </Tab>
                <Tab
                    value="sauce"
                    active={active === 'sauce'}
                    onClick={() => {
                        newActiveHandler('sauce');
                    }}
                >
                    Соусы
                </Tab>
            </div>
            {isLoading === false ? (
                <Scrollbars
                    //smooth="true"
                    style={{
                        width: '100%',
                        height: '100%',
                    }}
                    ref={scrollRef}
                >
                    <div className="scroll">
                        <h2 ref={bunsRef}>Булочки</h2>
                        <div ref={bunsRefChange} className="cards-grid">
                            {buns.map((bun) => {
                                return (
                                    <IngredienCard
                                        key={bun._id}
                                        ingredient={bun}
                                    />
                                );
                            })}
                        </div>
                        <h2 ref={stuffRef}>Начинки</h2>
                        <div ref={stuffRefChange} className="cards-grid">
                            {stuff.map((main) => {
                                return (
                                    <IngredienCard
                                        key={main._id}
                                        ingredient={main}
                                    />
                                );
                            })}
                        </div>
                        <h2 ref={saucesRef}>Соусы</h2>
                        <div ref={saucesRefChange} className="cards-grid">
                            {sauces.map((sauce) => {
                                return (
                                    <IngredienCard
                                        key={sauce._id}
                                        ingredient={sauce}
                                    />
                                );
                            })}
                        </div>
                    </div>
                </Scrollbars>
            ) : (
                <div className="ingredients-loading">
                    <img src={loader} alt="Загрузка..." />
                </div>
            )}
        </div>
    );
};

export default BurgerIngredients;
