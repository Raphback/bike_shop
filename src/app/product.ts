export type Product = {
    id: number;
    name: string;
    category: string;
    description: string;
    price: number;
    imageUrl?: string;
    discount?: number;
}