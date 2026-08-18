import { useState } from "react";
import type { Order } from "../model/models";
import styles from "../styles/orders-style.module.css";
import { format, formatDistanceToNow } from "date-fns";

interface ActiveOrderCardProps {
    order: Order;
    onMarkReady: (orderId: string) => void;
    loading: boolean;
}

export default function ActiveOrderCard({ order, onMarkReady, loading }: ActiveOrderCardProps) {
    const [showConfirm, setShowConfirm] = useState(false);

    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <div>
                    <h2>Order #{order.orderId.slice(-7)}</h2>
                    <p>Placed {formatDistanceToNow(new Date(order.placedAt + "Z"), { addSuffix: true })}</p>
                    <p>Placed at: {format(new Date(order.placedAt + "Z"), "dd/MM/yyyy HH:mm:ss")}</p>
                </div>
                <div className={styles.state}>
                    <p>{order.state}</p>
                </div>
            </div>

            <div className={styles.section}>
                <div>
                    <h3>Customer Info</h3>
                    <p>{order.customer.name}</p>
                    <p>{order.customer.email}</p>
                </div>

                <div>
                    <h3>Delivery Address</h3>
                    <p>{order.deliveryAddress.street} {order.deliveryAddress.number}</p>
                    <p>{order.deliveryAddress.postalCode} {order.deliveryAddress.city}</p>
                </div>
            </div>

            <div className={styles.section}>
                <h3>Total Amount</h3>
                <strong style={{ color: "#C9EFADFF" }}>€{order.totalAmount.toFixed(2)}</strong>
            </div>

            <div className={styles.section}>
                <h3>Order Items</h3>
                <ul>
                    {order.items.map(item => (
                        <li key={item.dishId}>
                            {item.quantity} x {item.dishName} - €{item.totalPrice.toFixed(2)}
                        </li>
                    ))}
                </ul>
            </div>

            <div className={styles.buttons}>
                <button
                    className={styles.accept}
                    disabled={loading}
                    onClick={() => setShowConfirm(true)}
                >
                    {loading ? "Processing..." : "Mark as Ready"}
                </button>
            </div>

            {showConfirm && (
                <div className={styles.modalBackdrop}>
                    <div className={styles.modal}>
                        <h3>Mark Order as Ready?</h3>
                        <p>Are you sure you want to mark this order as ready for pickup?</p>
                        <div className={styles.modalButtons}>
                            <button
                                onClick={() => {
                                    onMarkReady(order.orderId);
                                    setShowConfirm(false);
                                }}
                            >
                                Yes
                            </button>
                            <button onClick={() => setShowConfirm(false)}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}