import { FC } from 'react';
import styles from './Status.module.css';

interface IProps {
    status: 'created' | 'pending' | 'done';
}

const Status: FC<IProps> = ({ status }) => {
    switch (status) {
        case 'created':
            return <p className={styles.created}>Создан</p>;
        case 'done':
            return <p className={styles.done}>Выполнен</p>;
        case 'pending':
            return <p className={styles.pending}>В обработке</p>;
    }
};

export default Status;
