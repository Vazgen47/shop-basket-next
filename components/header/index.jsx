'use client';
import { useContext } from 'react';
import { CartContext } from '@/contexts/CartContext';
import { SidebarContext } from '@/contexts/SidebarContext';
import Link from 'next/link';
import Image from 'next/image';
import styles from './header.module.css';

export default function Header() {
    const { amount } = useContext(CartContext);
    const { setIsOpen } = useContext(SidebarContext);

    return (
        <header className={styles.header}>
            <Link href={'/'} className={styles.logo}>
                <Image src={'/logo.png'} alt='logo' width={90} height={30} loading="eager" />
            </Link>

            <div className={styles.cart} onClick={() => setIsOpen(true)}>
                <Image src={'/cart.svg'} alt='cart' width={30} height={30} />
                <p className="amount">{amount}</p>
            </div>
        </header>
    )
}
