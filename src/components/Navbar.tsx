// Navbar.tsx
import { useContext } from "react";
import SecurityContext from "../context/SecurityContext";
import { keycloak } from "../context/SecurityContextProvider";
import { useNavigate, useParams } from "react-router-dom";
import { usePendingOrders, useActiveOrders } from "../hooks/useRestaurantOrders.ts";

import styles from "../styles/navbar-style.module.css";

export default function Navbar() {

    const { loggedInUser, isAuthenticated } = useContext(SecurityContext);
    const { id } = useParams();
    const navigate = useNavigate();

    const restaurantId = id || "";

    const { data: pendingOrders } = usePendingOrders(restaurantId);
    const { data: activeOrders } = useActiveOrders(restaurantId);

    const handleLogout = () => {
        keycloak.logout({ redirectUri: window.location.origin });
    };

    return (
        <nav className={styles.navbar}>

            {/* Logo */}
            <div
                onClick={() => navigate("/owner/restaurant")}
                className={styles.logo}
            >
                KeepDishesGoing
            </div>

            {isAuthenticated() && loggedInUser && (
                <div className={styles.rightSection}>

                    {/* Owner Navigation */}
                    {loggedInUser.roles.includes("owner") && restaurantId && (
                        <>
                            {/* Pending Orders */}
                            <div
                                className={styles.navItem}
                                onClick={() => navigate("/owner/orders/pending")}
                            >
                                Pending Orders
                                {pendingOrders && pendingOrders.length > 0 && (
                                    <span className={styles.badgePending}>
                                        {pendingOrders.length}
                                    </span>
                                )}
                            </div>

                            {/* Active Orders */}
                            <div
                                className={styles.navItem}
                                onClick={() => navigate("/owner/orders/active")}
                            >
                                Active Orders
                                {activeOrders && activeOrders.length > 0 && (
                                    <span className={styles.badgeActive}>
                                        {activeOrders.length}
                                    </span>
                                )}
                            </div>
                        </>
                    )}

                    <span>{loggedInUser.name}</span> |
                    <span className={styles.role}>
                        {loggedInUser.roles.includes("owner") ? "Owner" : "admin"}
                    </span>

                    <button
                        onClick={handleLogout}
                        className={styles.logoutButton}
                    >
                        Logout
                    </button>
                </div>
            )}
        </nav>
    );
}