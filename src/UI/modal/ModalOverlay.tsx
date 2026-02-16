import styles from './ModalOverlay.module.css';
import { createPortal } from 'react-dom';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../redux/store';
import { closeModal } from '../../redux/slices/modalSlice';
import { FC, ReactNode } from 'react';

interface IProps {
    children: ReactNode;
}

const ModalOverlay: FC<IProps> = ({ children }) => {
    const dispatch = useDispatch<AppDispatch>();
    return createPortal(
        <div
            className={styles.main}
            onClick={() => {
                dispatch(closeModal());
            }}
        >
            {children}
        </div>,
        document.getElementById('react-modals') as HTMLElement
    );
};

export default ModalOverlay;
