'use client';

import Image from "next/image";
import { CartContext } from "@/contexts/CartContext";
import { ProductContext } from "@/contexts/ProductContext";
import { useContext } from "react";
import { useRouter } from "next/navigation";
import styles from './Product.module.css';

export default function Product({ id }) {
    const { add } = useContext(CartContext);
    const { findProductById } = useContext(ProductContext);
    const product = findProductById(id);
    const router = useRouter();

    return product && (
        <div className={styles.product}>
            <Image
                src={product.image}
                alt={product.title}
                width={200}
                height={200}
                style={{ objectFit: 'contain' }}
            />

            <div className={styles.content}>
                <h1>{product.title}</h1>
                <p><b>Category:</b> {product.category}</p>
                <p><b>Description:</b> {product.description}</p>
                <p><b>Price:</b> ${(product.price).toFixed(2)}</p>

                <div>
                    <button onClick={() => router.push('/')}>go back</button>
                    <button onClick={() => add(product)}>add to cart</button>
                </div>
            </div>
        </div>
    )
}
