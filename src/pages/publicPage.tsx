import { useNavigate } from "react-router";

export default function PublicPage() {
    const navigate = useNavigate();

    return (
        <div
            style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",  // full viewport height
                flexDirection: "column",
                textAlign: "center",

            }}
        >
            <h1>Welcome to Keep Dishes Going</h1>
            <p>Select your role to continue:</p>
            <div style={{ marginTop: "2rem", display: "flex", gap: "2rem" }}>
                <button
                    onClick={() => navigate("/customer")}
                    style={{
                        padding: "1rem 2rem",
                        borderRadius: "9999px",
                        border: "none",
                        backgroundColor: "rgba(0,0,0,0.75)",
                        color: "white",
                        fontSize: "1rem",
                        cursor: "pointer",
                    }}
                >
                    I'm a Customer
                </button>

                <button
                    onClick={() => navigate("/owner/restaurant")}
                    style={{
                        padding: "1rem 2rem",
                        borderRadius: "9999px",
                        border: "none",
                        backgroundColor: "rgba(0,0,0,0.75)",
                        color: "white",
                        fontSize: "1rem",
                        cursor: "pointer",
                    }}
                >
                    I'm an Owner
                </button>
            </div>
        </div>
    );
}
