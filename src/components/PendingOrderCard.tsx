import {useEffect, useState} from "react";
import type { Order } from '../model/models';
import styles from "../styles/orders-style.module.css";

import {format, formatDistanceToNow} from 'date-fns'


interface OrderCardProps {
    order: Order;
    onAccept: (orderId: string) => void;
    onReject: (orderId: string, reason: string) => void;
}


export default function PendingOrderCard({ order, onAccept, onReject }: OrderCardProps) {
    const [showRejectModal, setShowRejectModal] = useState(false);
    const [reason, setReason] = useState("");



    function Countdown({ deadline }: { deadline?: string | null }) {
        const [currentTime, setCurrentTime] = useState(new Date());

        useEffect(() => {
            const interval = setInterval(() => {
                setCurrentTime(new Date());
            }, 1000);

            return () => clearInterval(interval);
        }, []);

        if (!deadline) return null;

        const deadlineDate = new Date(deadline + "Z"); // 🔥 force UTC
        const diffMs = deadlineDate.getTime() - currentTime.getTime();

        if (diffMs <= 0) {
            return <span style={{ color: "red" }}>Expired</span>;
        }

        const diffSeconds = Math.floor(diffMs / 1000);
        const minutes = Math.floor(diffSeconds / 60);
        const seconds = diffSeconds % 60;

        return (
            <span>
            {minutes}:{seconds.toString().padStart(2, "0")}
        </span>
        );
    }


    const handleReject = () => {
        if (!reason) {
            alert("Please enter a rejection reason");
            return;
        }
        onReject(order.orderId, reason);
        setReason("");
        setShowRejectModal(false);
    };

    return (
        <div className={styles.card}>
            <div className={styles.header}>

                <div>
                    <h2>Order #{order.orderId.slice(-7)}</h2>
                    <p>Placed {formatDistanceToNow(new Date(order.placedAt + 'Z'), {addSuffix: true})}</p>
                    <p>Placed at: {format(new Date(order.placedAt + 'Z' ) , 'dd/MM/yyyy HH:mm:ss').toLocaleString()}</p>
                    <p>Deadline: {format(new Date(order.decisionDeadline + 'Z' ) , 'dd/MM/yyyy HH:mm:ss').toLocaleString()}</p>
                </div>

                <div className={styles.state}>
                    <p>{order.state}</p>
                    <span><Countdown deadline={order.decisionDeadline}/></span>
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
              <strong style={{color:"#C9EFADFF"}}><p>€{order.totalAmount.toFixed(2)}</p></strong>
            </div>

            <div className={styles.section}>
                <h3>Order Items</h3>
                <ul>
                    {order.items.map((item) => (
                        <li key={item.dishName}>
                            {item.quantity} x {item.dishName} - €{item.totalPrice.toFixed(2)}
                        </li>
                    ))}
                </ul>
            </div>

            <div className={styles.buttons}>
                <button className={styles.accept} onClick={() => onAccept(order.orderId)}>
                    Accept
                </button>
                <button className={styles.reject} onClick={() => setShowRejectModal(true)}>
                    Reject
                </button>
            </div>

            {showRejectModal && (
                <div className={styles.modalBackdrop}>
                    <div className={styles.modal}>
                        <h3>Rejecting Order Reason</h3>
                        <textarea
                            placeholder="Enter rejection reason..."
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                        />
                        <div className={styles.modalButtons}>
                            <button onClick={handleReject}>Submit</button>
                            <button onClick={() => setShowRejectModal(false)}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}


        </div>
    );
}