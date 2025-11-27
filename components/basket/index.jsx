'use client';
import { useContext } from 'react';
import { SidebarContext } from '@/contexts/SidebarContext';
import { CartContext } from '@/contexts/CartContext';
import Image from 'next/image';
import styles from './basket.module.css';

export default function Basket() {
  const { isOpen, setIsOpen } = useContext(SidebarContext);
  const { orders, amount, total, plus, minus, remove, clear } = useContext(CartContext);

  if (!isOpen) {
    return null;
  }

  return (
    <div className={styles.basket}>

      <div className={styles.head}>
        <h2>Shopping Bag ({amount})</h2>

        <Image
          src={'/arrow-right.svg'}
          alt='arrow'
          width={28}
          height={28}
          onClick={() => setIsOpen(false)}
        />
      </div>

      <div className={styles.orders}>
        {
          orders.map(elem => (
            <div key={elem.id} className={styles.order}>

              <Image
                src={elem.image}
                alt={elem.title}
                width={70}
                height={70}
                style={{ objectFit: 'contain' }}
              />

              <div className={styles.content}>
                <div className={styles.heading}>
                  <h3>{elem.title.slice(0, 15)}...</h3>

                  <Image
                    src='/xmark.svg'
                    alt='x-mark'
                    width={28}
                    height={28}
                    onClick={() => remove(elem.id)}
                  />
                </div>

                <div className={styles.bottomSide}>
                  <div className={styles.amount}>
                    <button onClick={() => minus(elem)}>-</button>
                    {elem.quantity}
                    <button onClick={() => plus(elem.id)}>+</button>
                  </div>

                  <div className={styles.price}>
                    <p>Price: {(elem.price).toFixed(2)}</p>
                    <p>Total: {(elem.price * elem.quantity).toFixed(2)}</p>
                  </div>
                </div>
              </div>

            </div>
          ))
        }
      </div>

      {!!orders.length && <div className={styles.total}>
        <p>Total: ${(total).toFixed(2)}</p>

        <Image
          src='/trash.svg'
          alt='trash'
          width={28}
          height={28}
          onClick={clear}
        />
      </div>}

    </div>
  )
}
