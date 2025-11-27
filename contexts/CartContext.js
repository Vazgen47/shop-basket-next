'use client';

import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
    const [orders, setOrders] = useState([]);
    const [amount, setAmount] = useState(0);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const data = localStorage.getItem('orders');
        if (data) setOrders(JSON.parse(data));
    }, [])

    useEffect(() => {
        const amount = orders.reduce((acc, elem) => acc + elem.quantity, 0);
        setAmount(amount);

        const total = orders.reduce((acc, elem) => acc + elem.price * elem.quantity, 0);
        setTotal(total);

        localStorage.setItem('orders', JSON.stringify(orders));
    }, [orders])

    const add = (product) => {
        const existingOrder = orders.find(elem => elem.id === product.id);

        if (existingOrder) {
            const newOrders = orders.map(elem => {
                if (elem.id === existingOrder.id) {
                    elem.quantity = elem.quantity + 1;
                }

                return elem;
            });

            setOrders(newOrders);
        } else {
            const newOrder = { ...product, quantity: 1 };
            setOrders([...orders, newOrder]);
        }
    };

    const plus = (id) => {
        const newOrders = orders.map(elem => {
            if (elem.id === id) {
                elem.quantity = elem.quantity + 1;
            }

            return elem;
        });

        setOrders(newOrders);
    };

    const minus = (product) => {
        if (product.quantity - 1 === 0) {
            return remove(product.id);
        }

        const newOrders = orders.map(elem => {
            if (elem.id === product.id) {
                elem.quantity = elem.quantity - 1;
            }

            return elem;
        });

        setOrders(newOrders);        
    };

    const remove = (id) => {
        const newOrders = orders.filter(elem => elem.id !== id);
        setOrders(newOrders);
    };

    const clear = () => {
        setOrders([]);
    };

    return (
        <CartContext.Provider value={{ orders, amount, total, add, plus, minus, remove, clear}}>
            {children}
        </CartContext.Provider>
    )
}