'use client';

import { createContext, useEffect, useState } from "react";

export const ProductContext = createContext();

export default function ProductProvider({ children }) {
    const [prodcuts, setProducts] = useState(null);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products', { next: { revalidate: 60 } })
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.log(err));
    }, []);

    const findProductById = (id) => {
        if (prodcuts) {
            const res = prodcuts.find(elem => elem.id === parseInt(id));
            return res;
        }
    };

    return (
        <ProductContext.Provider value={{ prodcuts, findProductById }}>
            {children}
        </ProductContext.Provider>
    )
}