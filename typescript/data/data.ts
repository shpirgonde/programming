export const numbers: number[] = [1, 2, 3, 4, 4, 5, 6, 7, 8, 9, 10];

export interface User {
    id: number;
    name: string;
    role: string;
    isActive: boolean;
    salary: number;
}


export const users: User[] = [
    { id: 1, name: "Alice", role: "Developer", isActive: true, salary: 95000 },
    { id: 2, name: "Bob", role: "Designer", isActive: false, salary: 75000 },
    { id: 3, name: "Charlie", role: "Manager", isActive: true, salary: 110000 }
]