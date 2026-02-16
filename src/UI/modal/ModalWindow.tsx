import styles from './ModalWindow.module.css';
import { CloseIcon } from '@ya.praktikum/react-developer-burger-ui-components';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import { closeModal } from '../../redux/slices/modalSlice';
import { FC, ReactNode } from 'react';
import { OrderInfo } from '../../types/types';

interface IProps {
    children: ReactNode;
}

const ModalWindow: FC<IProps> = ({ children }) => {
    const dispatch = useDispatch<AppDispatch>();
    const type = useSelector((state: RootState) => state.modal.type);
    const number = useSelector((state: RootState) => state.modal.content);
    return (
        <div
            className={styles.main}
            onClick={(e) => {
                e.stopPropagation();
            }}
        >
            <div className={styles.hat}>
                {type === 'ingredient' && <h1>Детали ингредиента</h1>}

                {type === 'order-info' && (
                    <h1>{(number as OrderInfo).number}</h1>
                )}

                <div className={styles.pointer}>
                    <CloseIcon
                        type="secondary"
                        onClick={() => {
                            dispatch(closeModal());
                        }}
                    />
                </div>
            </div>
            <div className={styles.content}>{children}</div>
        </div>
    );
};

export default ModalWindow;
