// pages/OrderTrackingPage.tsx
import {useNavigate, useParams} from "react-router-dom";
import { useOrder } from "../hooks/useOrder.ts";
import styles from "../styles/order-tracking.module.css";
import {
    PiCheckCircleDuotone,
    PiClockUserDuotone,
    PiCookingPotDuotone,
    PiPackageDuotone,
    PiTruckDuotone, PiXCircleDuotone
} from "react-icons/pi";
import OrderSummaryCard from "../components/OrderSummeryCard.tsx";
import { useBasket } from "../hooks/useBasket.ts";
import type { Order, OrderState } from "../model/models";
import { useEffect, useState } from "react";



export default function OrderTrackingPage() {
    const { orderId } = useParams<{ orderId: string }>();
    const navigate = useNavigate();
    const { data: order, isLoading, error } = useOrder(orderId || "");
    console.log("Order: "+order)
    const basket = useBasket();
  const [showDeliveredPopup, setShowDeliveredPopup] = useState(false);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (order?.state !== "DELIVERED") return;

    setShowDeliveredPopup(true);
    setCountdown(5);

    const countdownInterval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownInterval);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    const redirectTimeout = setTimeout(() => {
      navigate("/customer");
    }, 5000);

    return () => {
      clearInterval(countdownInterval);
      clearTimeout(redirectTimeout);
    };
  }, [order?.state, navigate]);



    if (isLoading) return <div className={styles.loading}>Loading order...</div>;
    if (error) return <div className={styles.loading}>Failed to load order</div>;
    if (!order) return <div className={styles.loading}>Loading order...</div>;

    const STATUS_STEPS: OrderState[] = [
        "PENDING_DECISION",
        "ACCEPTED",
        "READY_FOR_PICKUP",
        "PICKED_UP",
        "DELIVERED",
    ];

    const STATUS_LABELS: Record<OrderState, string> = {
        PENDING_DECISION: "Placed",
        ACCEPTED: "Accepted",
        READY_FOR_PICKUP: "Ready For Pickup",
        PICKED_UP: "Picked Up & On the way",
        DELIVERED: "Delivered",
        REJECTED: "Rejected",
        CANCELLED: "Cancelled",
    };

    const STATUS_DESCRIPTIONS: Record<OrderState, string> = {
        PENDING_DECISION: "Waiting to be accepted by the restaurant",
        ACCEPTED: "Order is getting prepared",
        READY_FOR_PICKUP: "Order ready and waiting for courier pickup",
        PICKED_UP: "Courier is on the way to you",
        DELIVERED: "Order delivered — enjoy your meal!",
        REJECTED: "Order was rejected",
        CANCELLED: "Order was cancelled",
    };

    const STATUS_ICONS: Record<OrderState, JSX.Element> = {
        PENDING_DECISION: <PiClockUserDuotone size={50} />,
        ACCEPTED: <PiCheckCircleDuotone size={50} />,
        READY_FOR_PICKUP: <PiCookingPotDuotone size={50} />,
        PICKED_UP: <PiTruckDuotone size={50} />,
        DELIVERED: <PiPackageDuotone size={50} />,
        REJECTED: <PiXCircleDuotone  size={50} />,
        CANCELLED: <PiXCircleDuotone  size={50} />,
    };
    const isRejected = order.state === "REJECTED"


    const currentStepIndex = isRejected
        ? STATUS_STEPS.indexOf("ACCEPTED") // stop timeline at accepted
        : STATUS_STEPS.indexOf(order.state as OrderState);

    return (
        <div className={styles.container}>
          {showDeliveredPopup && (
              <div className={styles.deliveryOverlay}>
                <div className={styles.deliveryPopup}>
                  <div className={styles.deliveryIcon}>
                    <PiCheckCircleDuotone size={70} />
                  </div>

                  <h2>Your Order Has Been Delivered! 🎉</h2>

                  <p>
                    Your order has been successfully delivered.
                    <br />
                    We hope you enjoy your meal!
                  </p>

                  <div className={styles.redirectBarContainer}>
                    <div
                        className={styles.redirectBar}
                        style={{
                          animationDuration: "5s",
                        }}
                    />
                  </div>

                  <p className={styles.redirectText}>
                    Returning to the home page in <strong>{countdown}</strong> seconds...
                  </p>

                  <button
                      className={styles.goHomeButton}
                      onClick={() => navigate("/customer")}
                  >
                    Return Home Now
                  </button>
                </div>
              </div>
          )}
            <div className={styles.OrderCard}>
                <h1 className={styles.title}>Order Tracking</h1>

                <p className={styles.subtitle}>
                   <span style={{fontWeight:"bold"}}> Order # </span> { order.orderId.slice(-7)}
                    <br/>
                    <span style={{fontWeight:"bold"}}>Date & Time: </span>  {order.placedAt}
                </p>
            </div>

            <div className={`${styles.card} ${isRejected ? styles.rejectedCard : ""}`}>
                <div className={styles.timelineHorizontal}>
                    {STATUS_STEPS.map((step, index) => {
                        const isCompleted = index < currentStepIndex;
                        const isActive = index === currentStepIndex;

                        return (
                            <div key={step} className={styles.stepWrapperHorizontal}>
                                <div
                                    className={`${styles.circle} ${
                                        isRejected && step === "ACCEPTED"
                                            ? styles.rejectedCircle // ✅ ADDED
                                            : isCompleted
                                                ? styles.completed
                                                : isActive
                                                    ? styles.active
                                                    : ""
                                    }`}
                                >
                                    {isRejected && step === "ACCEPTED" ? "✖" : isCompleted ? "✓" : ""}
                                </div>

                                <div
                                    className={`${styles.statusDiv} ${
                                        isRejected && step === "ACCEPTED"
                                            ? styles.statusRejected 
                                            : isCompleted || isActive
                                                ? styles.statusDone
                                                : styles.statusPending
                                    }`}
                                >
                                    <span className={styles.statusIcon}>
                                        {isRejected && step === "ACCEPTED"
                                            ? <PiXCircleDuotone size={50} />
                                            : STATUS_ICONS[step]}
                                    </span>

                                    <span className={styles.statusLabel}>
                                        <h2>Order</h2>
                                        <h2>{isRejected && step === "ACCEPTED" ? "Rejected" : STATUS_LABELS[step]}</h2>
                                        <p className={styles.statusDescription}>{isRejected && step === "ACCEPTED" ? "This order was rejected by the restaurant" : STATUS_DESCRIPTIONS[step]}
                                        </p>
                                    </span>
                                </div>

                                {index !== STATUS_STEPS.length - 1 && (
                                    <div
                                        className={`${styles.lineHorizontal} ${
                                            isCompleted ? styles.completedLine : ""
                                        }`}
                                    />
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
            {isRejected && (
                <div className={styles.rejectionBox}>
                    <h3>Order Rejected</h3>
                    <p>
                        <strong>Reason:</strong> {order.rejectionReason || "No reason provided"}
                    </p>

                    <button
                        className={styles.reorderButton}
                        onClick={() => navigate("/")}
                    >
                        Go Home & Order Again
                    </button>
                </div>
            )}

            <div className={styles.summaryContainer}>
                <OrderSummaryCard items={basket.items} total={basket.total} />

                <div className={styles.customerCard}>
                    <h2 className={styles.cardTitle}>Customer Information</h2>
                    <p className={styles.cardText}><strong>Name:</strong> {order.customer.name}</p>
                    <p className={styles.cardText}><strong>Email:</strong> {order.customer.email}</p>

                    <h2 className={styles.cardTitle}>Delivery Address</h2>
                    <p className={styles.cardText}>
                        {order.deliveryAddress.street} <br />
                        {order.deliveryAddress.postalCode} {order.deliveryAddress.city} <br />
                        {order.deliveryAddress.country}
                    </p>
                </div>

            </div>


        </div>


    );
}

// pages/OrderTrackingPage.tsx ( VERTICAL )
//
// import { useEffect, useState } from "react";
// import styles from "../styles/order-tracking.module.css";
// import {
//     PiCheckCircleDuotone,
//     PiClockUserDuotone,
//     PiCookingPotDuotone,
//     PiPackageDuotone,
//     PiTruckDuotone
// } from "react-icons/pi";
//
// /* ============================= */
// /* Backend Enum Mapping */
// /* ============================= */
//
// export type OrderStatus =
//     | "PENDING_DECISION"
//     | "ACCEPTED"
//     | "READY_FOR_PICKUP"
//     | "PICKED_UP"
//     | "DELIVERED";
//
// type Order = {
//     id: string;
//     status: OrderStatus;
//     restaurantName: string;
// };
//
// /* Timeline order */
// const STATUS_STEPS: OrderStatus[] = [
//     "PENDING_DECISION",
//     "ACCEPTED",
//     "READY_FOR_PICKUP",
//     "PICKED_UP",
//     "DELIVERED",
// ];
//
// /* UI Labels */
// const STATUS_LABELS: Record<OrderStatus, string> = {
//     PENDING_DECISION: "Placed ",
//     ACCEPTED: "Accepted",
//     READY_FOR_PICKUP: "Ready For Pickup",
//     PICKED_UP: "Picked Up & On the way",
//     DELIVERED: "Delivered",
// };
//
// const STATUS_DESCRIPTIONS: Record<OrderStatus, string> = {
//     PENDING_DECISION: "Waiting to be accepted by the restaurant",
//     ACCEPTED: "Order is getting prepared",
//     READY_FOR_PICKUP: "Order ready and waiting for courier pickup",
//     PICKED_UP: "Courier is on the way to you",
//     DELIVERED: "Order delivered — enjoy your meal!",
// };
//
// const STATUS_ICONS: Record<OrderStatus, JSX.Element> = {
//     PENDING_DECISION: <PiClockUserDuotone size={60} />,
//     ACCEPTED: <PiCheckCircleDuotone size={60} />,
//     READY_FOR_PICKUP: <PiCookingPotDuotone size={60} />,
//     PICKED_UP: <PiTruckDuotone size={60} />,
//     DELIVERED: <PiPackageDuotone size={60} />,
// };
//
// export default function OrderTrackingPage() {
//     const [order, setOrder] = useState<Order | null>(null);
//
//     /* Replace with real API call later */
//     useEffect(() => {
//         const fakeOrder: Order = {
//             id: "12345",
//             status: "READY_FOR_PICKUP", // change this to test UI
//             restaurantName: "Bella Italia",
//         };
//
//         setOrder(fakeOrder);
//     }, []);
//
//     if (!order) return <div className={styles.loading}>Loading order...</div>;
//
//     const currentStepIndex = STATUS_STEPS.indexOf(order.status);
//
//     return (
//         <div className={styles.container}>
//             <div className={styles.OrderCard}>
//                 <h1 className={styles.title}>Order Tracking</h1>
//                 <p className={styles.subtitle}>
//                     Order #{order.id} • {order.restaurantName}
//                 </p>
//             </div>
//
//             <div className={styles.card}>
//                 <div className={styles.timeline}>
//                     {STATUS_STEPS.map((step, index) => {
//                         const isCompleted = index < currentStepIndex;
//                         const isActive = index === currentStepIndex;
//
//                         return (
//                             <div key={step} className={styles.stepWrapper}>
//                                 <div
//                                     className={`${styles.circle} ${
//                                         isCompleted
//                                             ? styles.completed
//                                             : isActive
//                                                 ? styles.active
//                                                 : ""
//                                     }`}
//                                 >
//                                     {isCompleted ? "✓" : ""}
//                                 </div>
//
//                                 <div
//                                     className={`${styles.statusDiv} ${
//                                         isCompleted || isActive
//                                             ? styles.statusDone
//                                             : styles.statusPending
//                                     }`}
//                                 >
//                                     <span className={styles.statusIcon}>
//                                         {STATUS_ICONS[step]}
//                                     </span>
//
//                                     <span className={styles.statusLabel}>
//                                         <h2>Order</h2>
//                                         <h2>{STATUS_LABELS[step]}</h2>
//                                         <p className={styles.statusDescription}>
//                                             {STATUS_DESCRIPTIONS[step]}
//                                         </p>
//                                     </span>
//
//                                 </div>
//
//                                 {index !== STATUS_STEPS.length - 1 && (
//                                     <div
//                                         className={`${styles.line} ${
//                                             isCompleted ? styles.completedLine : ""
//                                         }`}
//                                     />
//                                 )}
//                             </div>
//                         );
//                     })}
//                 </div>
//             </div>
//         </div>
//     );
// }

