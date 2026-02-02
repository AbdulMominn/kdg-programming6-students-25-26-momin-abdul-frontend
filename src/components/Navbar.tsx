// Navbar.tsx
import { useContext } from "react";

import SecurityContext from "../context/SecurityContext";
import { keycloak } from "../context/SecurityContextProvider"; // import your keycloak instance

export default function Navbar() {

    const { loggedInUser, isAuthenticated } = useContext(SecurityContext);


    const handleLogout = () => {
        keycloak.logout({ redirectUri: window.location.origin }); // logout and redirect to main page
    };

    return (
        <nav style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "1rem 2rem",
            color: "white"
        }}>
            <div
                style={{ fontWeight: "bold", fontSize: "1.5rem" }}
                onMouseEnter={e => e.currentTarget.style.color = "lightblue"}
                onMouseLeave={e => e.currentTarget.style.color = "white"}
            >

                KeepDishesGoing
            </div>

            {isAuthenticated() && loggedInUser && (
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <span>{loggedInUser.name}</span> |
                    <span style={{color:"lightblue"}}>{loggedInUser.roles.includes("owner") ? "Owner" : "admin"}</span>
                    <button
                        onClick={handleLogout}
                        style={{
                            backgroundColor: "#951313",
                            color: "white",
                            border: "none",
                            padding: "0.5rem 1rem",
                            borderRadius: "6px",
                            cursor: "pointer"
                        }}
                    >
                        Logout
                    </button>
                </div>
            )}
        </nav>
    );
}
