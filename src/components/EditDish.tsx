import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getRestaurantDishes, editDish } from "../services/apiBackend";

// Same enums as AddDishForm for consistency
const dishTypes = ["STARTER", "MAIN", "DESSERT"];
const foodTags = ["LACTOSE", "VEGAN", "GLUTEN", "NUT_FREE", "SUGAR_FREE", "HIGH_PROTEIN"];

export default function EditDish() {
    const { id, dishId } = useParams();
    const navigate = useNavigate();

    const [dish, setDish] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Load the current dish details
    useEffect(() => {
        const loadDish = async () => {
            if (!id || !dishId) return;
            try {
                const dishes = await getRestaurantDishes(id);
                const foundDish = dishes.find((d: any) => d.id === dishId);
                if (!foundDish) throw new Error("Dish not found");
                setDish({
                    name: foundDish.name || "",
                    price: foundDish.price || 0,
                    type: foundDish.type || "",
                    tags: Array.isArray(foundDish.tags) ? foundDish.tags[0] || "" : foundDish.tags || "",
                    pictureUrl: foundDish.pictureUrl || "",
                });
            } catch (err) {
                console.error(err);
                setError("Failed to load dish details");
            } finally {
                setLoading(false);
            }
        };
        loadDish();
    }, [id, dishId]);

    // Handle update/save
    const handleSave = async () => {
        if (!id || !dishId || !dish) return;
        try {
            await editDish(id, dishId, dish);
            alert("✅ Dish updated successfully!");
            navigate(`/owner/restaurant/${id}`);
        } catch (err) {
            console.error(err);
            alert("❌ Failed to update dish");
        }
    };

    if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;
    if (error) return <p style={{ color: "red", textAlign: "center" }}>{error}</p>;
    if (!dish) return <p style={{ textAlign: "center" }}>Dish not found</p>;

    return (
        <div
            style={{
                maxWidth: "500px",
                margin: "3rem auto",
                padding: "2rem",
                backgroundColor: "rgba(9,9,9,0.29)",
                borderRadius: "15px",
                color: "white",
            }}
        >
            <h2 style={{ textAlign: "center" }}>Edit Dish</h2>

            {/* Name */}
            <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "0.25rem" }}>Name</label>
                <input
                    type="text"
                    value={dish.name}
                    onChange={(e) => setDish({ ...dish, name: e.target.value })}
                    style={{
                        width: "100%",
                        boxSizing: "border-box",
                        padding: "0.5rem 1rem",
                        borderRadius: "9999px",
                        border: "1px solid #ccc",
                        outline: "none",
                    }}
                />
            </div>

            {/* Price */}
            <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "0.25rem" }}>Price (€)</label>
                <input
                    type="number"
                    step="0.01"
                    value={dish.price}
                    onChange={(e) => setDish({ ...dish, price: parseFloat(e.target.value) })}
                    style={{
                        width: "100%",
                        boxSizing: "border-box",
                        padding: "0.5rem 1rem",
                        borderRadius: "9999px",
                        border: "1px solid #ccc",
                        outline: "none",
                    }}
                />
            </div>

            {/* Dish Type Dropdown */}
            <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "0.25rem" }}>Type</label>
                <select
                    value={dish.type}
                    onChange={(e) => setDish({ ...dish, type: e.target.value })}
                    style={{
                        width: "100%",
                        boxSizing: "border-box",
                        padding: "0.5rem 1rem",
                        borderRadius: "9999px",
                        border: "1px solid #ccc",
                        outline: "none",
                        backgroundColor: "white",
                        color: "black",
                    }}
                >
                    <option value="">Select Type</option>
                    {dishTypes.map((type) => (
                        <option key={type} value={type}>
                            {type}
                        </option>
                    ))}
                </select>
            </div>

            {/* Food Tags Dropdown */}
            <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "0.25rem" }}>Tags</label>
                <select
                    value={dish.tags}
                    onChange={(e) => setDish({ ...dish, tags: e.target.value })}
                    style={{
                        width: "100%",
                        boxSizing: "border-box",
                        padding: "0.5rem 1rem",
                        borderRadius: "9999px",
                        border: "1px solid #ccc",
                        outline: "none",
                        backgroundColor: "white",
                        color: "black",
                    }}
                >
                    <option value="">Select Tag</option>
                    {foodTags.map((tag) => (
                        <option key={tag} value={tag}>
                            {tag}
                        </option>
                    ))}
                </select>
            </div>

            {/* Picture URL */}
            <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "0.25rem" }}>Picture URL</label>
                <input
                    type="text"
                    value={dish.pictureUrl}
                    onChange={(e) => setDish({ ...dish, pictureUrl: e.target.value })}
                    style={{
                        width: "100%",
                        boxSizing: "border-box",
                        padding: "0.5rem 1rem",
                        borderRadius: "9999px",
                        border: "1px solid #ccc",
                        outline: "none",
                    }}
                />
            </div>

            {/* Preview */}
            {dish.pictureUrl && (
                <div style={{ textAlign: "center", marginTop: "1rem" }}>
                    <img
                        src={dish.pictureUrl}
                        alt={dish.name}
                        style={{
                            width: "100%",
                            maxHeight: "250px",
                            objectFit: "cover",
                            borderRadius: "8px",
                        }}
                    />
                </div>
            )}

            {/* Buttons */}
            <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
                <button
                    onClick={handleSave}
                    style={{
                        backgroundColor: "#4f46e5",
                        color: "white",
                        border: "none",
                        borderRadius: "9999px",
                        padding: "0.7rem 1.5rem",
                        cursor: "pointer",
                        fontWeight: 500,
                        marginRight: "1rem",
                    }}
                >
                    Save Changes
                </button>
                <button
                    onClick={() => navigate(`/owner/restaurant/${id}`)}
                    style={{
                        backgroundColor: "gray",
                        color: "white",
                        border: "none",
                        borderRadius: "9999px",
                        padding: "0.7rem 1.5rem",
                        cursor: "pointer",
                        fontWeight: 500,
                    }}
                >
                    ← Cancel
                </button>
            </div>
        </div>
    );
}
