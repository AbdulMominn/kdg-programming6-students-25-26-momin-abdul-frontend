import { useEffect, useState } from "react";
import {
    getOwnerRestaurant,
    createRestaurant,
    getRestaurantDishes
} from "../services/apiBackend";

import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const pillInputStyle: React.CSSProperties = {
    width: "100%",
    marginBottom: "0.75rem",
    padding: "0.5rem 1rem",
    borderRadius: "9999px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "0.95rem",
    boxSizing: "border-box",
};

const pillButtonStyle: React.CSSProperties = {
    padding: "0.6rem 1.5rem",
    borderRadius: "9999px",
    border: "none",
    backgroundColor: "#4f46e5",
    color: "white",
    fontWeight: 500,
    cursor: "pointer",
};

const labelStyle: React.CSSProperties = {
    display: "block",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "0.25rem",
    width: "100%",
};

const formContainerStyle: React.CSSProperties = {
    margin: "2rem auto",
    width: "550px", // widened container
    textAlign: "left",
    backgroundColor: "rgba(9,9,9,0.29)",
    padding: "2rem",
    borderRadius: "15px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

const CUISINE_OPTIONS = [
    "ITALIAN", "CHINESE", "JAPANESE", "INDIAN", "MEXICAN", "FRENCH", "THAI",
    "MEDITERRANEAN", "AMERICAN", "KOREAN", "VIETNAMESE", "SPANISH", "GREEK", "TURKISH", "OTHER",
];

export default function OwnerRestaurant() {
    const [restaurant, setRestaurant] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);
    const [setDishes] = useState<any[]>([]);
    const [form, setForm] = useState({
        name: "",
        address: { street: "", city: "", postalCode: "", country: "" },
        email: "",
        pictureUrl: ["", ""],
        cuisineType: "",
        preparation_time: 0,
        openingHours: {
            monday: "", tuesday: "", wednesday: "", thursday: "", friday: "", saturday: "", sunday: ""
        },
    });
    const navigate = useNavigate();

    useEffect(() => {
        getOwnerRestaurant()
            .then((r) => {
                if (r) {
                    setRestaurant(r);
                    if (r.id) loadDishes(r.id);
                } else {
                    setRestaurant(null);
                }
            })
            .catch((err) => {
                console.error("No restaurant found or failed:", err);
                setRestaurant(null);
            })
            .finally(() => setLoading(false));
    }, []);


    const loadDishes = (restaurantId: string) =>
        getRestaurantDishes(restaurantId).then(setDishes).catch(console.error);

    const handleCreateRestaurant = async () => {
        await createRestaurant(form);
        const res = await getOwnerRestaurant();
        setRestaurant(res);
    };


    if (loading) return <p>Loading...</p>;

    // Restaurant creation form
    if (!restaurant)
        return (
            <div style={{ textAlign: "center", marginTop: "5%" }}>
                <h1>Create Your Restaurant</h1>
                <p>Fill in the details below to start</p>

                <div style={formContainerStyle}>
                    <div style={{ marginBottom: "0.5rem" }}>
                        <label style={labelStyle}>Restaurant Name</label>
                        <input
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            style={pillInputStyle}
                        />
                    </div>

                    <div style={{ marginBottom: "0.5rem" }}>
                        <label style={labelStyle}>Email</label>
                        <input
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            style={pillInputStyle}
                        />
                    </div>

                    <div style={{ marginBottom: "0.5rem" }}>
                        <label style={labelStyle}>Street Address</label>
                        <input
                            value={form.address.street}
                            onChange={(e) =>
                                setForm({ ...form, address: { ...form.address, street: e.target.value } })
                            }
                            style={pillInputStyle}
                        />
                    </div>

                    <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem", alignItems: "flex-end" }}>
                        <div style={{ flex: 1 }}>
                            <label style={labelStyle}>City</label>
                            <input
                                value={form.address.city}
                                onChange={(e) =>
                                    setForm({ ...form, address: { ...form.address, city: e.target.value } })
                                }
                                style={pillInputStyle}
                            />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={labelStyle}>Postal Code</label>
                            <input
                                value={form.address.postalCode}
                                onChange={(e) =>
                                    setForm({ ...form, address: { ...form.address, postalCode: e.target.value } })
                                }
                                style={pillInputStyle}
                            />
                        </div>
                    </div>

                    <div style={{ marginBottom: "0.5rem" }}>
                        <label style={labelStyle}>Country</label>
                        <input
                            value={form.address.country}
                            onChange={(e) =>
                                setForm({ ...form, address: { ...form.address, country: e.target.value } })
                            }
                            style={pillInputStyle}
                        />
                    </div>

                    {form.pictureUrl.map((url, idx) => (
                        <div style={{ marginBottom: "0.5rem" }} key={idx}>
                            <label style={labelStyle}>Picture URL {idx + 1}</label>
                            <input
                                value={url}
                                onChange={(e) => {
                                    const newUrls = [...form.pictureUrl];
                                    newUrls[idx] = e.target.value;
                                    setForm({ ...form, pictureUrl: newUrls });
                                }}
                                style={pillInputStyle}
                            />
                        </div>
                    ))}

                    <div style={{
                        display: "flex",
                        gap: "1rem",
                        marginBottom: "1rem",
                        alignItems: "center",
                    }}>
                        <div style={{ flex: 1 }}>
                            <label style={labelStyle}>Cuisine Type</label>
                            <select
                                value={form.cuisineType}
                                onChange={(e) => setForm({ ...form, cuisineType: e.target.value })}
                                style={pillInputStyle}
                            >
                                <option value="" disabled>Select Cuisine</option>
                                {CUISINE_OPTIONS.map((c) => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>

                        <div style={{ width: "150px" }}>
                            <label style={labelStyle}>Preparation Time</label>
                            <input
                                type="number"
                                value={form.preparation_time}
                                onChange={(e) => setForm({ ...form, preparation_time: +e.target.value })}
                                style={pillInputStyle}
                            />
                        </div>
                    </div>
                    <h4 style={{ textAlign: "center", marginTop: "1rem" }}>Opening Hours</h4>
                    {Object.keys(form.openingHours).map((day) => (
                        <div style={{ marginBottom: "0.5rem" }} key={day}>
                            <label style={labelStyle}>
                                {day.charAt(0).toUpperCase() + day.slice(1)}
                            </label>
                            <input
                                placeholder="09:00-22:00 or Closed"
                                value={form.openingHours[day as keyof typeof form.openingHours]}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        openingHours: { ...form.openingHours, [day]: e.target.value },
                                    })
                                }
                                style={pillInputStyle}
                            />
                        </div>
                    ))}

                    <div style={{ textAlign: "center", marginTop: "1rem" }}>
                        <button onClick={handleCreateRestaurant} style={pillButtonStyle}>
                            Create Restaurant
                        </button>
                    </div>
                </div>
            </div>
        );

    //Restaurant display
    return (
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <Navbar />
            <h1 style={{ marginBottom: "2rem", color: "white" }}>Your Restaurant</h1>

            <div
                style={{
                    display: "inline-block", // prevents the card from stretching
                    backgroundColor: "black",
                    borderRadius: "15px",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                    width: "400px",
                    padding: "1.5rem",
                    cursor: "pointer",
                    transition: "transform 0.2s ease"
                }}
                onClick={() => navigate(`/owner/restaurant/${restaurant.id}`)}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
            >
                <img
                    src={
                        restaurant.pictureUrl && restaurant.pictureUrl.length > 0
                            ? restaurant.pictureUrl[1]
                            : "https://www.pngkey.com/png/detail/360-3608307_placeholder-hotel-house.png"
                    }
                    alt={restaurant.name}
                    style={{ width: "100%", borderRadius: "10px", marginBottom: "1rem" ,height:"500px"}}
                />
                <h2>{restaurant.name}</h2>
                <p>{restaurant.email}</p>
                <p>{restaurant.address.city}, {restaurant.address.country}</p>
                <p>Cuisine: {restaurant.cuisineType}</p>
            </div>
        </div>
    );

}
