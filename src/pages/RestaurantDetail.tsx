import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    getRestaurantDishes,
    getOwnerRestaurant,
    publishDish,
    unpublishDish,
    markDishOutOfStock,
    markDishBackInStock,
    manuallyOpenRestaurant,
    manuallyCloseRestaurant,
    checkRestaurantOpen
} from "../services/apiBackend";
import Navbar from "../components/Navbar.tsx";

export default function RestaurantDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [restaurant, setRestaurant] = useState<any | null>(null);
    const [dishes, setDishes] = useState<any[]>([]);
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [isManualMode, setIsManualMode] = useState<boolean>(false);

    const loadRestaurantData = async () => {
        if (!id) return;

        const r = await getOwnerRestaurant();
        setRestaurant(r);

        const ds = await getRestaurantDishes(id);
        setDishes(ds.map(dish => ({
            ...dish,
            inStock: !dish.outOfStock,
        })));

        setIsManualMode(r.manuallyClosed);

        const openStatus = r.manuallyClosed ? false : await checkRestaurantOpen(id);
        console.log("checkRestaurantOpen returned:", openStatus); // <-- DEBUG LOG
        setIsOpen(openStatus);
    };

    useEffect(() => {
        loadRestaurantData();
    }, [id]);

    // === Publish toggle ===
    const handlePublishToggle = async (dish: any) => {
        if (!id) return;
        try {
            if (dish.state === "PUBLISHED") {
                await unpublishDish(id, dish.id);
            } else {
                await publishDish(id, dish.id);
            }
            await loadRestaurantData();
        } catch (err) {
            console.error(err);
        }
    };

    // === Stock toggle ===
    const handleStockToggle = async (dish: any) => {
        if (!id) return;
        try {
            if (dish.inStock) {
                await markDishOutOfStock(id, dish.id);
            } else {
                await markDishBackInStock(id, dish.id);
            }
            await loadRestaurantData();
        } catch (err) {
            console.error(err);
        }
    };

    // === Manual open/close toggle ===
    const toggleManualOpen = async () => {
        if (!id || !restaurant) return;

        try {
            if (!isManualMode) {
                await manuallyCloseRestaurant(id);
            } else {
                await manuallyOpenRestaurant(id);
            }

            const r = await getOwnerRestaurant();
            setRestaurant(r);

            setIsManualMode(r.manuallyClosed);

            const openStatus = r.manuallyClosed ? false : await checkRestaurantOpen(id);
            console.log("checkRestaurantOpen returned:", openStatus);
            setIsOpen(openStatus);


        } catch (err) {
            console.error(err);
        }
    };


    if (!restaurant) return <p>Loading...</p>;

    return (
        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "1rem" }}>
            <Navbar />
            <h1 style={{ textAlign: "center" }}>Your Restaurant</h1>

            {/* Banner */}
            <div style={{ position: "relative", height: "300px", overflow: "hidden", borderRadius: "12px" }}>
                <img
                    src={
                        Array.isArray(restaurant.pictureUrl) && restaurant.pictureUrl.length > 0
                            ? restaurant.pictureUrl[0]
                            : typeof restaurant.pictureUrl === "string"
                                ? restaurant.pictureUrl
                                : "https://www.pngkey.com/png/detail/360-3608307_placeholder-hotel-house.png"
                    }
                    alt={restaurant.name || "Restaurant"}
                    style={{ width: "100%", objectFit: "cover" }}
                />
                <h1 style={{
                    position: "absolute",
                    bottom: "15px",
                    left: "20px",
                    color: "white",
                    textShadow: "0px 2px 8px rgba(0,0,0,0.7)"
                }}>
                    {restaurant.name}
                </h1>

                {/* Status badge */}
                <div style={{
                    position: "absolute",
                    top: "15px",
                    right: "20px",
                    backgroundColor: isOpen ? "green" : "red",
                    color: "white",
                    padding: "8px 16px",
                    borderRadius: "20px",
                    fontWeight: "bold",
                }}>
                    {isOpen ? "OPEN" : "CLOSED"}
                </div>
            </div>

            {/* Info */}
            <div style={{ marginTop: "1rem", textAlign:"left"}}>
                <p><b>Email:</b> {restaurant.email}</p>
                <p><b>Address:</b> {restaurant.address?.street}, {restaurant.address?.city}</p>
                <p><b>Postal Code:</b>  {restaurant.address?.postalCode} </p>
                <p><b>Cuisine Type:</b> {restaurant.cuisineType}</p>
                <p><b>Preparation Time:</b> {restaurant.preparation_time}</p>

            </div>

            {/* Opening Hours */}
            {restaurant.openingHours && (
                <div style={{ marginTop: "1rem" }}>
                    <h3>Opening Hours</h3>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                        {["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"].map((day, index) => {
                            const hours = restaurant.openingHours[day];
                            const todayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;
                            const isToday = index === todayIndex;

                            const displayHours =
                                hours === "CLOSED" || hours === "00:00-00:00"
                                    ? "Closed"
                                    : typeof hours === "string"
                                        ? hours
                                        : `${hours.open} - ${hours.close}`;

                            return (
                                <li
                                    key={day}
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        padding: "4px 8px",
                                        borderRadius: "6px",
                                        backgroundColor: isToday ? "rgba(221,137,26,0.16)" : "transparent",
                                        color: isToday ? "orange" : "white",
                                        fontWeight: isToday ? "bold" : "normal",
                                    }}
                                >
          <span style={{ textTransform: "capitalize", width: "130px" }}>
            {day.charAt(0) + day.slice(1).toLowerCase()}
          </span>
                                    <span>{displayHours}</span>
                                </li>
                            );
                        })}
                    </ul>
                </div>

            )}

            {/* Manual toggle */}
            <div style={{ marginTop: "1rem" }}>
                <button
                    onClick={toggleManualOpen}
                    style={{
                        backgroundColor: "orange",
                        color: "black",
                        border: "none",
                        borderRadius: "8px",
                        padding: "0.5rem 1rem",
                        cursor: "pointer",
                    }}
                >
                    {!isManualMode
                        ? "Switch to Manual Mode"
                        : "Return to Automatic Mode"}
                </button>
                {isManualMode && (
                    <p style={{ marginTop: "0.5rem" }}>
                        Manual mode active — restaurant is manually set to <b>CLOSED</b>
                    </p>
                )}
            </div>

            {/* Dishes */}
            <div style={{ marginTop: "2rem" }}>
                <h2>Menu</h2>
                {dishes.length === 0 ? (
                    <p>No dishes yet.</p>
                ) : (
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                        gap: "1rem"
                    }}>
                        {dishes.map((dish) => (
                            <div key={dish.id} style={{
                                backgroundColor: "rgba(0,0,0,0.53)",
                                borderRadius: "10px",
                                padding: "1rem",
                                textAlign: "center",
                            }}>
                                <img
                                    src={dish.pictureUrl || "https://via.placeholder.com/150"}
                                    alt={dish.name}
                                    style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }}
                                />
                                <h4 style={{marginBottom:"10px"}}>{dish.name}</h4>
                                <p style={{marginBottom:"5px"}}>€{dish.price}</p>
                                <strong><p style={{backgroundColor:"orange", borderRadius: "20px", color:"black"}}>{dish.foodTags}</p>
                                </strong>
                                {/* Stock toggle */}
                                <div style={{ marginTop: "0.5rem" }}>
                                    <label>
                                        <input
                                            type="checkbox"
                                            checked={dish.inStock}
                                            onChange={() => handleStockToggle(dish)}
                                        />{" "}
                                        In Stock
                                    </label>
                                </div>

                                {/* Publish toggle */}
                                <div style={{ marginTop: "0.5rem" }}>
                                    <label>
                                        <input
                                            type="checkbox"
                                            checked={dish.state === "PUBLISHED"}
                                            onChange={() => handlePublishToggle(dish)}
                                        />{" "}
                                        Published
                                    </label>
                                </div>

                                {/* ✅ Edit button */}
                                <div style={{ marginTop: "0.8rem" }}>
                                    <button
                                        onClick={() => navigate(`/owner/restaurant/${id}/edit-dish/${dish.id}`)}
                                        style={{
                                            backgroundColor: "orange",
                                            color: "black",
                                            border: "none",
                                            borderRadius: "6px",
                                            padding: "0.4rem 0.8rem",
                                            cursor: "pointer",
                                        }}
                                    >
                                        Edit
                                    </button>
                                </div>
                            </div>
                        ))}

                    </div>
                )}
            </div>

            <div style={{ textAlign: "center", marginTop: "2rem" }}>
                <button
                    onClick={() => navigate(`/owner/restaurant/${id}/add-dish`)}
                    style={{
                        backgroundColor: "orange",
                        color: "black",
                        border: "none",
                        borderRadius: "9999px",
                        padding: "0.8rem 1.5rem",
                        cursor: "pointer",
                        fontWeight: 500,
                    }}
                >
                    + Add New Dish
                </button>
            </div>
        </div>
    );
}
