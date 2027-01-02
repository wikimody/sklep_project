export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
}

export const products: Product[] = [
    {
        id: 1,
        name: "Laptop Lenovo",
        description: "Laptop do nauki i pracy.",
        price: 2499,
        image: "https://placehold.co/300x200?text=Laptop"
    },
    {
        id: 2,
        name: "Mysz Logitech",
        description: "Bezprzewodowa mysz komputerowa.",
        price: 99,
        image: "https://placehold.co/300x200?text=Mysz"
    },
    {
        id: 3,
        name: "Klawiatura gamingowa",
        description: "Klawiatura mechaniczna RGB.",
        price: 199,
        image: "https://placehold.co/300x200?text=Klawiatura"
    },
    {
        id: 4,
        name: "Monitor Samsung",
        description: "Monitor 24 cale Full HD.",
        price: 599,
        image: "https://placehold.co/300x200?text=Monitor"
    }
];