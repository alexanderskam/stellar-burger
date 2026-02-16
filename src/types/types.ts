export interface IIngredient {
    calories: number;
    carbohydrates: number;
    fat: number;
    image: string;
    image_large: string;
    image_mobile: string;
    inConstructor: number;
    name: string;
    price: number;
    proteins: number;
    type: string;
    __v: number;
    _id: string;
}

export interface IIngredientWithNID {
    calories: number;
    carbohydrates: number;
    fat: number;
    image: string;
    image_large: string;
    image_mobile: string;
    inConstructor: number;
    name: string;
    price: number;
    proteins: number;
    type: string;
    __v: number;
    _id: string;
    nid: string;
}

export interface Order {
    order: {
        number: number;
    };
}

export interface ErrorMessage {
    message: string;
}

export type EmptyObject = {
    [K in any]: never;
};

export interface OrderInfo {
    status: 'done' | 'pending' | 'created';
    name: string;
    number: string;
    date: string;
    totalCost: number;
    ingredients: IIngredient[];
}
