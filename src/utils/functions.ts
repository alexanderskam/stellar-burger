import axios from 'axios';
import { BASE_URL } from './constants';

export const burgerName = async (arr: string[]): Promise<string> => {
    try {
        const response = await axios.post(`https://${BASE_URL}/api/orders`, {
            arr,
        });
        return response.data;
    } catch (error) {
        console.log('Error fetching order');
        throw error;
    }
};
