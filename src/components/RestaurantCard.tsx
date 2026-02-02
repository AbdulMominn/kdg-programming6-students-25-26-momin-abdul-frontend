import { useNavigate } from "react-router-dom";
import { useState } from "react";

interface Restaurant {
    id?: string;
    name: string;
    address?: { city?: string };
    pictureUrl?: string[] | string;
    cuisineType?: string;
    preparation_time?: number;
    isOpen?: boolean;
}

export default function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
    const navigate = useNavigate();

    const images: string[] = [];

    if (Array.isArray(restaurant.pictureUrl) && restaurant.pictureUrl.length > 0) {
        images.push(...restaurant.pictureUrl);
    } else if (restaurant.pictureUrl && typeof restaurant.pictureUrl === "string") {
        images.push(...restaurant.pictureUrl.split(",").map((url) => url.trim()));
    } else {
        images.push("https://via.placeholder.com/250x150");
    }

    const [currentIndex, setCurrentIndex] = useState(0);
    const prevImage = () => setCurrentIndex((i) => (i === 0 ? images.length - 1 : i - 1));
    const nextImage = () => setCurrentIndex((i) => (i === images.length - 1 ? 0 : i + 1));

    return (
        <div
            onClick={() => navigate(`/customer/restaurant/${restaurant.id}`)}
            style={{
                borderRadius: "15px",
                padding: "1rem",
                width: "250px",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                cursor: "pointer",
                backgroundColor: "rgba(4,4,4,0.65)",
                boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
                transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "scale(1.05)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)";
            }}
            onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "scale(1)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 10px rgba(0,0,0,0.15)";
            }}
        >
            <div style={{ position: "relative", width: "100%" }}>
                <img
                    src={images[currentIndex]}
                    alt={restaurant.name}
                    style={{ width: "100%", borderRadius: "10px", objectFit: "cover", height: "150px" }}
                />
                {images.length > 1 && (
                    <>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                prevImage();
                            }}
                            style={{
                                position: "absolute",
                                top: "50%",
                                left: "5px",
                                transform: "translateY(-50%)",
                                background: "rgba(0,0,0,0.60)",
                                color: "#fff",
                                border: "none",
                                borderRadius: "30%",
                                width: "28px",
                                cursor: "pointer",
                            }}
                        >
                        <strong>‹</strong>
                        </button>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                nextImage();
                            }}
                            style={{
                                position: "absolute",
                                top: "50%",
                                right: "5px",
                                transform: "translateY(-50%)",
                                background: "rgba(0,0,0,0.60)",
                                color: "#fff",
                                border: "none",
                                borderRadius: "30%",
                                width: "28px",
                                cursor: "pointer",
                            }}
                        >
                         <strong> ›</strong>
                        </button>
                    </>
                )}
            </div>

            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width:"100%"
            }}>
                <h3 style={{ margin: "0.5rem 0" }}>{restaurant.name}</h3>
                <p
                    style={{
                        margin: "0.5rem 0",
                        color: restaurant.isOpen ? "green" : "red",
                        fontSize: "small",
                        fontWeight: "bold"
                    }}
                >
                    {restaurant.isOpen ? "OPEN" : "CLOSED"}
                </p>
            </div>

            <p style={{ margin: "0.05rem 0" }}>
                <strong>Cuisine: </strong> {restaurant.cuisineType}
            </p>
            <p style={{ margin: "0.05rem 0" }}>
                <strong>Prep Time: </strong> {restaurant.preparation_time} mins
            </p>
            <p style={{ margin: "0.05rem 0" }}>{restaurant.address?.city}</p>
        </div>
    );
}
