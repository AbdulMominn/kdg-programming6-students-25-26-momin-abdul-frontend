import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useRestaurantDishes } from "../hooks/useRestaurantDishes";
import { Box, FormControl, MenuItem, Select, OutlinedInput } from "@mui/material";
import {useDishActions} from "../hooks/useDishActions.ts";

const dishTypes = ["STARTER", "MAIN", "DESSERT"];
const foodTags = ["LACTOSE", "VEGAN", "GLUTEN", "NUT_FREE", "SUGAR_FREE", "HIGH_PROTEIN"];

export default function EditDish() {
    const { id, dishId } = useParams();
    const navigate = useNavigate();

    const { data: dishes, isLoading, isError } = useRestaurantDishes(id);
    const { edit } = useDishActions(id);

    // find dish directly
    const foundDish = dishes?.find((d: any) => d.id === dishId);

    // draft-only local state
    const [draft, setDraft] = useState<any | null>(null);

    // initialize draft ONCE when dish exists
    if (foundDish && !draft) {
        setDraft({
            draftName: foundDish.draftName ?? "",
            draftPrice: foundDish.draftPrice ?? "",
            draftTags: Array.isArray(foundDish.draftFoodTags) ? foundDish.draftFoodTags : [],
            draftPictureUrl: foundDish.draftPictureUrl ?? "",
            draftFoodType: foundDish.draftDishType ?? "MAIN",
        });
    }

    const handleSave = () => {
        if (!id || !dishId || !draft) return;

        edit.mutate(
            {
                dishId,
                updatedData: {
                    draftName: draft.draftName,
                    draftPrice: draft.draftPrice,
                    draftFoodTags: draft.draftTags,
                    draftPictureUrl: draft.draftPictureUrl,
                    draftFoodType: draft.draftFoodType,
                }
            },
            {
                onSuccess: () => {
                    alert("✅ Dish updated successfully!");
                    navigate(`/owner/restaurant/${id}`);
                },
                onError: (err) => {
                    console.error(err);
                    alert("❌ Failed to update dish");
                }
            }
        );
    };

    if (isLoading) return <p style={{ textAlign: "center" }}>Loading...</p>;
    if (isError || !foundDish)
        return <p style={{ textAlign: "center", color: "red" }}>Dish not found</p>;
    if (!draft) return null;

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
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "0.25rem" }}>
                    Name
                </label>
                <input
                    type="text"
                    value={draft.draftName ?? foundDish.name}

                    onChange={(e) =>
                        setDraft({ ...draft, draftName: e.target.value })
                    }
                    style={{
                        width: "100%",
                        padding: "0.5rem 1rem",
                        borderRadius: "9999px",
                        border: "1px solid #ccc",
                    }}
                />
            </div>

            {/* Price */}
            <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "0.25rem" }}>
                    Price (€)
                </label>
                <input
                    type="number"
                    step="0.01"
                    value={draft.draftPrice ?? foundDish.price}
                    onChange={(e) =>
                        setDraft({
                            ...draft,
                            draftPrice:
                                e.target.value === "" ? "" : parseFloat(e.target.value),
                        })
                    }
                    style={{
                        width: "100%",
                        padding: "0.5rem 1rem",
                        borderRadius: "9999px",
                        border: "1px solid #ccc",
                    }}
                />
            </div>

            {/* Dish type (read-only) */}
            <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "0.25rem" }}>
                    Type
                </label>
                <select
                    value={draft.draftFoodType}
                    onChange={(e) =>
                        setDraft({ ...draft, draftFoodType: e.target.value })
                    }
                    style={{
                        width: "100%",
                        padding: "0.5rem 1rem",
                        borderRadius: "9999px",
                        border: "1px solid #ccc",
                        backgroundColor: "#e5e5e5",
                        color: "black",
                    }}
                >
                    {dishTypes.map((type) => (
                        <option key={type} value={type}>
                            {type}
                        </option>
                    ))}
                </select>
            </div>

            {/* Food Tags (draft only) */}
            <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "0.25rem" }}>
                    Tags
                </label>
                <FormControl fullWidth>
                    <Select
                        value=""
                        onChange={(e) => {
                            const tag = e.target.value;
                            setDraft({
                                ...draft,
                                draftTags: draft.draftTags.includes(tag)
                                    ? draft.draftTags.filter((t: string) => t !== tag)
                                    : [...draft.draftTags, tag],
                            });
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
                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                {(draft.draftTags.length
                                        ? draft.draftTags
                                        : foundDish.foodTags
                                ).map((tag: string) => (
                                    <Box
                                        key={tag}
                                        sx={{
                                            backgroundColor: "#335e0a", color:"white",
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
                                {draft.draftTags.includes(tag) ? `✓ ${tag}` : tag}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </div>

            {/* Picture URL */}
            <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "0.25rem" }}>
                    Picture URL
                </label>
                <input
                    type="text"
                    value={draft.draftPictureUrl ?? foundDish.pictureUrl}
                    onChange={(e) =>
                        setDraft({ ...draft, draftPictureUrl: e.target.value })
                    }
                    style={{
                        width: "100%",
                        padding: "0.5rem 1rem",
                        borderRadius: "9999px",
                        border: "1px solid #ccc",
                    }}
                />
            </div>

            {/* Preview */}
            {(draft.draftPictureUrl || foundDish.pictureUrl) && (
                <img
                    src={draft.draftPictureUrl || foundDish.pictureUrl}
                    alt={draft.draftName || foundDish.name}
                    style={{
                        width: "100%",
                        maxHeight: "250px",
                        objectFit: "cover",
                        borderRadius: "8px",
                        marginTop: "1rem",
                    }}
                />
            )}

            {/* Actions */}
            <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
                <button
                    onClick={handleSave}
                    style={{
                        backgroundColor: "#335e0a",
                        borderRadius: "9999px",
                        padding: "0.7rem 1.5rem",
                        border: "none",
                        marginRight: "1rem",
                        cursor: "pointer",
                    }}
                >
                    Save Changes
                </button>
                <button
                    onClick={() => navigate(`/owner/restaurant/${id}`)}
                    style={{
                        backgroundColor: "gray",
                        borderRadius: "9999px",
                        padding: "0.7rem 1.5rem",
                        border: "none",
                        cursor: "pointer",
                        color: "white",
                    }}
                >
                    ← Cancel
                </button>
            </div>
        </div>
    );
}
