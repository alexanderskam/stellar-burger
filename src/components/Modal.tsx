import { useSelector } from 'react-redux';
import ModalContent from '../UI/modal/ModalContent';
import ModalOverlay from '../UI/modal/ModalOverlay';
import ModalWindow from '../UI/modal/ModalWindow';
import loader from '../images/3-dots-scale-white-36.svg';
import { RootState } from '../redux/store';
import styles from './Modal.module.css';
import { FC } from 'react';

const Modal: FC = () => {
    const loadingContent = useSelector(
        (state: RootState) => state.modal.loadingContent
    );
    return (
        <ModalOverlay>
            {loadingContent && (
                <div className={styles.loader}>
                    <img src={loader} alt="Загрузка..." />
                </div>
            )}
            {!loadingContent && (
                <ModalWindow>
                    <ModalContent />
                </ModalWindow>
            )}
        </ModalOverlay>
    );
};

export default Modal;
