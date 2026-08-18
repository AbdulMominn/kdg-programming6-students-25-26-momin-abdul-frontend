import { useOwnerRestaurant } from "../hooks/useOwnerRestaurant.ts";
import { useActiveOrders, useMarkReady } from "../hooks/useRestaurantOrders.ts";
import styles from "../styles/owner-restaurant.module.css";
import styleCard from "../styles/orders-style.module.css";

import ActiveOrderCard from "../components/ActiveOrderCard.tsx";

export default function ActiveOrdersPage() {
    const { data: restaurant, isLoading: restaurantLoading } = useOwnerRestaurant();
    const restaurantId = restaurant?.id || "";

    const { data: activeOrders, isLoading: ordersLoading } = useActiveOrders(restaurantId);
    const markReadyMutation = useMarkReady();

    if (restaurantLoading || ordersLoading) return <p>Loading...</p>;

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Active Orders</h1>

            <div className={styleCard.container}>
                {activeOrders && activeOrders.length > 0 ? (
                    activeOrders.map(order => (
                        <ActiveOrderCard
                            key={order.orderId}
                            order={order}
                            loading={markReadyMutation.isPending}
                            onMarkReady={(orderId) => markReadyMutation.mutate({ restaurantId, orderId })}
                        />
                    ))
                ) : (
                    <p>No active orders right now.</p>
                )}
            </div>
        </div>
    );
}