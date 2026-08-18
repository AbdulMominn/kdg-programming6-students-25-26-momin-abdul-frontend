import { useOwnerRestaurant } from "../hooks/useOwnerRestaurant.ts";
import { usePendingOrders, useAcceptOrder, useRejectOrder } from "../hooks/useRestaurantOrders.ts";

import styles from "../styles/owner-restaurant.module.css";
import stylesCard from "../styles/orders-style.module.css";
import PendingOrderCard from "../components/PendingOrderCard.tsx";




export default function PendingOrdersPage() {
    // ✅ Get restaurant data
    const { data: restaurant, isLoading: restaurantLoading } = useOwnerRestaurant();

    // ✅ Mutation hooks
    const acceptMutation = useAcceptOrder();
    const rejectMutation = useRejectOrder();

    // ✅ Get restaurant ID safely
    const restaurantId = restaurant?.id || "";

    // ✅ Fetch pending orders
    const { data: pendingOrders, isLoading: ordersLoading } = usePendingOrders(restaurantId);

    if (restaurantLoading || ordersLoading) return <p>Loading...</p>;


    return (

        <div >

            <h1 className={styles.title}>Pending Orders</h1>

            <div className={stylesCard.container}>

                {pendingOrders && pendingOrders.length > 0 ? (
                    pendingOrders.map(order => (
                        <PendingOrderCard
                            key={order.orderId}
                            order={order}
                            onAccept={(id) => acceptMutation.mutate({ restaurantId, orderId: id })}
                            onReject={(id, reason) => rejectMutation.mutate({ restaurantId, orderId: id, reason })}
                        />
                    ))

                ) : (


                    <p>No pending orders right now.</p>

                )}

            </div>


        </div>

    );
}