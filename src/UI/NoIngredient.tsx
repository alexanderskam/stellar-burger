import { DragIcon } from '@ya.praktikum/react-developer-burger-ui-components';
import './NoIngredient.css';
import { FC } from 'react';

interface IProps {
    bunType: 'bun-up' | 'bun-down' | 'stuff';
    ingredientDrag: boolean;
}

const NoIngredient: FC<IProps> = ({ bunType, ingredientDrag }) => {
    return (
        <>
            {bunType === 'bun-up' && (
                <div className="no-with-icon">
                    <div style={{ visibility: 'hidden' }}>
                        <DragIcon type="primary" />
                    </div>
                    <div
                        className="no-bun-up"
                        style={
                            ingredientDrag
                                ? {
                                      border: '2px dashed blue',
                                  }
                                : {}
                        }
                    >
                        <h1 className="no-text">Выберите булочку</h1>
                    </div>
                </div>
            )}
            {bunType === 'bun-down' && (
                <div className="no-with-icon">
                    <div style={{ visibility: 'hidden' }}>
                        <DragIcon type="primary" />
                    </div>
                    <div
                        className="no-bun-down"
                        style={
                            ingredientDrag
                                ? {
                                      border: '2px dashed blue',
                                  }
                                : {}
                        }
                    >
                        <h1 className="no-text">Выберите булочку</h1>
                    </div>
                </div>
            )}
            {bunType === 'stuff' && (
                <div className="no-with-icon">
                    <div style={{ visibility: 'hidden' }}>
                        <DragIcon type="primary" />
                    </div>
                    <div className="no-stuff">
                        <h1 className="no-text">Выберите начинку</h1>
                    </div>
                </div>
            )}
        </>
    );
};

export default NoIngredient;
