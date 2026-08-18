
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.tsx";
import {useOwnerRestaurant} from "../hooks/useOwnerRestaurant.ts";
import {useOwnerRestaurantDishes} from "../hooks/useOwnerRestaurantDishes.ts";
import {useRestaurantStatus} from "../hooks/useRestaurantStatus.ts";
import DishCard from "../components/DishCard.tsx";
import {useDishActions} from "../hooks/useDishActions.ts";
import PriceEvolutionChart from "../components/PriceEvolutionChart.tsx";
import {usePriceEvolution} from "../hooks/usePriceEvolution.ts";
import {publishAllPendingDishes} from "../services/apiBackend.ts";

export default function RestaurantDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: restaurant, isLoading: isLoadingRestaurant} = useOwnerRestaurant()
    const { data: dishes = [], isLoading: isLoadingRestaurantDishes} = useOwnerRestaurantDishes(id)
    const pendingDishCount = dishes.filter((dish) => dish.hasPendingChanges).length;

    const {
        isOpen,
        isChecking,
        manualClose,
        manualOpen,
        resetManualStatus,
    } = useRestaurantStatus(id);
    const { publish, unpublish, markOutOfStock, markBackInStock } = useDishActions(id);
    const { data: priceEvolution = [], isLoading: isLoadingPriceEvolution } = usePriceEvolution(id);


    // manual close with alert
    const handleManualClose = () => {
        manualClose.mutate(undefined, {
            onSuccess: () => {
                alert(
                    "Restaurant manually CLOSED.\n\n" +
                    "It will stay closed regardless of opening hours until you reopen it or reset to automatic mode."
                );
            },
        });
    };

    // manual open with alert
    const handleManualOpen = () => {
        manualOpen.mutate(undefined, {
            onSuccess: () => {
                alert(
                    "Restaurant manually OPENED.\n\n" +
                    "It is now open immediately, even outside scheduled opening hours."
                );
            },
        });
    };

    // reset with alert
    const handleResetAutomatic = () => {
        resetManualStatus.mutate(undefined, {
            onSuccess: () => {
                alert(
                    "Restaurant returned to AUTOMATIC mode.\n\n" +
                    "Opening and closing will now follow your scheduled opening hours."
                );
            },
        });
    };

  const handlePublishAllPending = async () => {
    if (!id) return;

    try {
      const count = await publishAllPendingDishes(id);

      console.log(`${count} dishes published`);

    } catch (error) {
      console.error("Failed to publish pending dishes:", error);
    }
  };

    if (isLoadingRestaurant || isLoadingRestaurantDishes || isChecking || isLoadingPriceEvolution) {
      return <p>Loading...</p>;
    }

    if (!restaurant) return <p>Failed to load restaurant. Make one First</p>;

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

          <div style={{ marginTop: "2rem" }}>
            <PriceEvolutionChart data={priceEvolution} />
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
                                        backgroundColor: isToday ? "rgb(138,184,94)" : "transparent",
                                        color: isToday ? "rgb(45,83,9)" : "white",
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
            <div style={{ marginTop: "1rem", display: "flex", gap: "1rem", justifyContent:"center" }}>
                <button
                    onClick={handleManualClose}
                    disabled={!isOpen || manualClose.isPending}
                    style={{
                        backgroundColor: "red",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        padding: "0.5rem 1rem",
                        cursor: "pointer",
                        opacity: !isOpen ? 0.5 : 1,
                    }}
                >
                    Close Manually
                </button>

                <button
                    onClick={handleManualOpen}
                    disabled={isOpen || manualOpen.isPending}
                    style={{
                        backgroundColor: "green",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        padding: "0.5rem 1rem",
                        cursor: "pointer",
                        opacity: isOpen ? 0.5 : 1,
                    }}
                >
                    Open Manually
                </button>

                <button
                    onClick={handleResetAutomatic}
                    disabled={resetManualStatus.isPending}
                    style={{
                        backgroundColor: "#606060",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "8px",
                        padding: "0.5rem 1rem",
                        cursor: "pointer",
                    }}
                >
                    Reset to Automatic
                </button>
            </div>

            {/* Dishes */}
            <div style={{ marginTop: "2rem" }}>
                <h2>Menu</h2>

              <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "1rem",
                  }}
              >
                {pendingDishCount > 0 && (
                    <button
                        onClick={handlePublishAllPending}
                        style={{
                          padding: "10px 16px",
                          borderRadius: "8px",
                          border: "none",
                          backgroundColor: "#335e0a",
                          color: "white",
                          cursor: "pointer",
                          fontWeight: "bold",
                        }}
                    >
                      Publish Pending Changes ({pendingDishCount})
                    </button>
                )}

              </div>



                {dishes.length === 0 ? (
                    <p>No dishes yet.</p>
                ) : (
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            flexWrap: "wrap",
                            gap: "1rem",
                        }}
                    >
                        {dishes.map((dish) => (
                            <DishCard
                                key={dish.id}
                                dish={dish}
                                restaurantId={id!}
                                handleStockToggle={(dish) => {
                                    if (dish.outOfStock) {
                                        markBackInStock.mutate(dish.id);
                                    } else {
                                        markOutOfStock.mutate(dish.id);
                                    }
                                }}

                                handlePublishToggle={(dish) => {
                                    if (dish.state === "PUBLISHED") {
                                        unpublish.mutate(dish.id);
                                    } else {
                                        publish.mutate(dish.id);
                                    }
                                }}

                                publishMutation={publish}

                            />
                        ))}
                    </div>
                )}
            </div>


            <div style={{ textAlign: "center", marginTop: "2rem" }}>
                <button
                    onClick={() => navigate(`/owner/restaurant/${id}/add-dish`)}
                    style={{
                        backgroundColor: "#335e0a",
                        color: "#ffffff",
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
