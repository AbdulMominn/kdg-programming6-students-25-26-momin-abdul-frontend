
import { useNavigate } from "react-router-dom";
import { RiPencilLine } from "react-icons/ri";
import styles from "../styles/dish-card.module.css";
import {MdPublish} from "react-icons/md";
import {Tooltip} from "@mui/material";
import type {UseMutationResult} from "@tanstack/react-query";


interface DishCardProps {
    dish: {
        id?: string;
        name?: string;
        draftName?: string;
        price?: number;
        draftPrice?: number;
        pictureUrl?: string;
        draftPictureUrl?: string;
        foodTags?: string[];
        draftFoodTags?: string[];
        outOfStock?: boolean;
        state?: string;
        hasPendingChanges:boolean;
    };
    restaurantId: string;
    handleStockToggle: (dish: any) => void;
    handlePublishToggle: (dish: any) => void;
    publishMutation: UseMutationResult<void, unknown, string, unknown>;
}

const DishCard = ({ dish, restaurantId, handleStockToggle, handlePublishToggle, publishMutation }: DishCardProps) => {
    const navigate = useNavigate();



    // Use draft if it exists, otherwise fallback to published
    const displayName = dish.draftName || dish.name;
    const displayPrice = dish.draftPrice ?? dish.price;
    const displayPicture = dish.draftPictureUrl || dish.pictureUrl || "https://via.placeholder.com/150";
    const displayTags = dish.draftFoodTags || dish.foodTags || [];

    return (
        <div className={styles.card}>



            {/* Image */}
            <div style={{ position: "relative" }}>
                <img
                    src={displayPicture}
                    alt={displayName}
                    className={styles.image}
                />

                {/* Toggles overlay */}
                <div
                    style={{
                        position: "absolute",
                        top: "10px",
                        left: "10px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.3rem",
                        backgroundColor: "rgba(0,0,0,0.5)",
                        padding: "0.3rem 0.5rem",
                        borderRadius: "10px",
                    }}
                >
                    {/* In Stock */}
                    <label style={{ display: "flex", alignItems: "center", gap: "0.3rem", color: "white" }}>
                        <input
                            type="checkbox"
                            checked={!dish.outOfStock}
                            onChange={() => handleStockToggle(dish)}
                        />
                        In Stock
                    </label>

                    {dish.hasPendingChanges && (
                        <Tooltip title="Publish Pending Changes" arrow placement="top">
                            <div
                                onClick={() => publishMutation.mutate(dish.id!)}
                                style={{
                                    position: "absolute",
                                    top: "-2px",
                                    left: "280px",
                                    backgroundColor:"rgba(0,0,0,0.61)",
                                    color: "lightblue",
                                    borderRadius:"10px",
                                    fontSize: "2rem",
                                    fontWeight: "bold",
                                    width:"50px",
                                    cursor: "pointer"
                                }}
                            >
                                <MdPublish />
                            </div>
                        </Tooltip>
                    )}


                    {/* Published */}
                    <label style={{ display: "flex", alignItems: "center", gap: "0.3rem", color: "white" }}>

                        <input
                            type="checkbox"
                            checked={dish.state === "PUBLISHED"}
                            disabled={dish.hasPendingChanges}
                            onChange={() => handlePublishToggle(dish)}
                        />
                        Published
                    </label>
                </div>
            </div>

            {/* Name & Price Row */}
            <div className={styles.row}>
                {/* Left: Name */}
                <div className={styles.left}>
                    <p className={styles.name}>{displayName}</p>
                    <div className={styles.tagsContainer}>
                        {displayTags.map((tag: string) => (
                            <span key={tag} className={styles.tagBox}>
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Separator */}
                <div className={styles.separator}></div>

                {/* Right: Price & Edit */}
                <div className={styles.right}>
                    <p className={styles.price}>{displayPrice?.toFixed(2)}€</p>
                    <p
                        className={styles.edit}
                        onClick={() => navigate(`/owner/restaurant/${restaurantId}/edit-dish/${dish.id}`)}
                    >
                        Edit dish <RiPencilLine />
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DishCard;
