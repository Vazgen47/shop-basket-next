'use client';

import { useContext } from "react";
import { ProductContext } from '@/contexts/ProductContext';
import { CartContext } from "@/contexts/CartContext";
import { useRouter } from "next/navigation";
import Image from "next/image";
import styles from './product-list.module.css';

export default function ProductList() {
    const { prodcuts } = useContext(ProductContext);
    const { add } = useContext(CartContext);
    const router = useRouter();

    return (
        <div className={styles.productList}>
            {
                prodcuts && prodcuts.map(elem => (
                    <div key={elem.id} className={styles.product}>
                        <Image 
                          src={elem.image} 
                          alt={elem.title} 
                          width={150} 
                          height={200} 
                          loading="eager"
                          style={{objectFit: 'contain'}}
                        />

                        <div className={styles.content}>
                            <h2>{elem.title.slice(0, 20)}...</h2>
                            <p>${elem.price.toFixed(2)}</p>

                            <div className={styles.action}>
                                <button onClick={() => add(elem)}>add to cart</button>
                                <button onClick={() => router.push(`/product/${elem.id}`)}>view details</button>
                            </div>
                        </div>

                    </div>
                ))
            }
        </div>
    )
}