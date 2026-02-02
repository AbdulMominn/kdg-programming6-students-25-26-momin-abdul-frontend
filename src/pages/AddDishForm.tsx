import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { addDish } from "../services/apiBackend";
import { Box, Chip, FormControl, MenuItem, Select, OutlinedInput } from "@mui/material";

const dishTypes = ["STARTER", "MAIN", "DESSERT"];
const foodTags = ["LACTOSE", "VEGAN", "GLUTEN", "NUT_FREE", "SUGAR_FREE", "HIGH_PROTEIN"];

export default function AddDishForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [dish, setDish] = useState({
        name: "",
        price: 0,
        type: "",
        tags: [] as string[],
        picture: "",
    });

    const handleSubmit = async () => {
        if (!id) return;
        await addDish(id, dish);
        navigate(`/owner/restaurant/${id}`);
    };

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
            <h2 style={{ textAlign: "center" }}>Add a New Dish</h2>

            {/* Name */}
            <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "0.25rem" }}>
                    Name
                </label>
                <input
                    type="text"
                    value={dish.name}
                    onChange={(e) => setDish({ ...dish, name: e.target.value })}
                    style={{
                        width: "100%",
                        boxSizing: "border-box",
                        padding: "0.5rem 1rem",
                        borderRadius: "20px",
                        border: "1px solid #ccc",
                        outline: "none",
                    }}
                />
            </div>

            {/* Price */}
            <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "0.25rem" }}>
                    Price
                </label>
                <input
                    type="number"
                    step="0.01"
                    value={dish.price}
                    onChange={(e) =>
                        setDish({ ...dish, price: e.target.value === "" ? 0 : parseFloat(e.target.value) })
                    }style={{
                        width: "100%",
                        boxSizing: "border-box",
                        padding: "0.5rem 1rem",
                        borderRadius: "20px",
                        border: "1px solid #ccc",
                        outline: "none",
                    }}
                />
            </div>

            {/* Dish Type Dropdown */}
            <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "0.25rem" }}>
                    Type
                </label>
                <select
                    value={dish.type}
                    onChange={(e) => setDish({ ...dish, type: e.target.value })}
                    style={{
                        width: "100%",
                        boxSizing: "border-box",
                        padding: "0.5rem 1rem",
                        borderRadius: "20px",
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

            {/* Food Tags with Chips */}
            <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "0.25rem" }}>
                    Tags
                </label>
                <FormControl fullWidth>
                    <Select
                        value="" // always empty to allow selecting
                        onChange={(e) => {
                            const tag = e.target.value;
                            if (dish.tags.includes(tag)) {
                                // remove tag if already selected
                                setDish({ ...dish, tags: dish.tags.filter((t) => t !== tag) });
                            } else {
                                // add tag if not selected
                                setDish({ ...dish, tags: [...dish.tags, tag] });
                            }
                        }}
                        displayEmpty
                        input={
                            <OutlinedInput
                                sx={{
                                    borderRadius: "20px",
                                    backgroundColor: "white",
                                    color: "black",
                                }}
                            />
                        }
                        renderValue={() => (
                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, p: 0.5 }}>
                                {dish.tags.map((tag) => (
                                    <Box
                                        key={tag}
                                        sx={{
                                            backgroundColor: "lightblue",
                                            color: "#213547",
                                            padding: "2px 8px",
                                            borderRadius: "8px",
                                            fontSize: "0.8rem",
                                        }}
                                    >
                                        {tag}
                                    </Box>
                                ))}
                            </Box>
                        )}
                    >
                        {foodTags.map((tag) => (
                            <MenuItem key={tag} value={tag}>
                                {dish.tags.includes(tag) ? `✓ ${tag}` : tag} {/* shows a check if selected */}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </div>

            {/* Picture */}
            <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "0.25rem" }}>
                    Picture URL
                </label>
                <input
                    type="text"
                    value={dish.picture}
                    onChange={(e) => setDish({ ...dish, picture: e.target.value })}
                    style={{
                        width: "100%",
                        boxSizing: "border-box",
                        padding: "0.5rem 1rem",
                        borderRadius: "20px",
                        border: "1px solid #ccc",
                        outline: "none",
                    }}
                />
            </div>

            {/* Preview */}
            {dish.picture && (
                <div style={{ textAlign: "center", marginTop: "1rem" }}>
                    <img
                        src={dish.picture}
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

            <div style={{ textAlign: "center" }}>
                <button
                    onClick={handleSubmit}
                    style={{
                        backgroundColor: "#dd891a",
                        color: "black",
                        border: "none",
                        borderRadius: "9999px",
                        padding: "0.7rem 1.5rem",
                        cursor: "pointer",
                        fontWeight: 500,
                    }}
                >
                    Save Dish
                </button>
            </div>
        </div>
    );
}
