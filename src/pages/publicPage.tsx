import { useNavigate } from "react-router";

export default function PublicPage() {
    const navigate = useNavigate();

    return (
        <div style={{ textAlign: "center", marginTop: "10%" }}>
            <h1>Welcome to Keep Dishes Going</h1>
            <p>Select your role to continue:</p>
            <div style={{ marginTop: "2rem", display: "flex", justifyContent: "center", gap: "2rem" }}>
                <button
                    onClick={() => navigate("/customer")}
                    style={{
                        padding: "1rem 2rem",
                        borderRadius: "9999px",
                        border: "none",
                        backgroundColor: "rgba(0,0,0,0.75)",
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
