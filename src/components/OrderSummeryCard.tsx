import styles from "../styles/checkout-page.module.css";

type OrderSummaryCardProps = {
    items: {
        dishId: string;
        name: string;
        quantity: number;
        price: number;
    }[];
    total: number;
};

export default function OrderSummaryCard({ items, total }: OrderSummaryCardProps) {
    return (
        <div className={styles.card}>
            <h2 className={styles.title}>Order Summary</h2>

            <div className={styles.items}>
                {items.map((item) => (
                    <div key={item.dishId} className={styles.item}>
                        <div className={styles.itemInfo}>
                            <span className={styles.quantity}>{item.quantity}×</span>
                            <span className={styles.name}>{item.name}</span>
                        </div>
                        <span className={styles.price}>
              €{(item.quantity * item.price).toFixed(2)}
            </span>
                    </div>
                ))}
            </div>

            <div className={styles.totalRow}>
                <span className={styles.totalText}>Total</span>
                <span className={styles.totalAmount}>€{total.toFixed(2)}</span>
            </div>
        </div>
    );
}
