import {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {useRestaurant} from "../hooks/useRestaurant.ts";
import {useRestaurantDishes} from "../hooks/useRestaurantDishes.ts";
import RestaurantMenu from "../components/CustomerDishCard.tsx";
import { useBasket } from "../hooks/useBasket";
import styles from "../styles/customer-restaurant-details.module.css";
import {useCustomerRestaurantOpenStatus} from "../hooks/useCustomerRestaurantOpenStatus.ts";
import PriceEvolutionChart from "../components/PriceEvolutionChart.tsx";
import {usePriceEvolution} from "../hooks/usePriceEvolution.ts";
import DeliveryEstimate from "../components/DeliveryEstimate";
import { useGeolocation } from "../hooks/useGeolocation";

export default function CustomerRestaurantDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { coordinates , getLocation} = useGeolocation();

  useEffect(() => {
    getLocation();
  }, []);

    const {data: restaurant, isLoading: isLoadingRestaurant, isError: isRestaurantError,} = useRestaurant(id);

    const {data: dishes = [], isLoading: isLoadingDishes,} = useRestaurantDishes(id);

    const {data: openStatus , isLoading: isCheckingOpen,} = useCustomerRestaurantOpenStatus(id);

    const basket = useBasket(id);

  const { data: priceEvolution = [], isLoading: isLoadingPriceEvolution } = usePriceEvolution(id);

    const isDifferentRestaurant =
        basket.activeRestaurantId &&
        basket.activeRestaurantId !== id;




    const [toastMessage, setToastMessage] = useState("");
    const [showToast, setShowToast] = useState(false);



    const isOpen = (() => {
        if (!restaurant) return false; // safety check
        // Manual overrides from your JSON
        if (restaurant.manuallyOpen === true && restaurant.manuallyClosed === false) return true;
        if (restaurant.manuallyOpen === false && restaurant.manuallyClosed === true) return false;

        // fallback to hook data
        return openStatus ?? false;
    })();

    const disableAddToCart = !isOpen || isDifferentRestaurant;


    const showAddToast = (message: string) => {
        setToastMessage(message);
        setShowToast(true);

        setTimeout(() => {
            setShowToast(false);
        }, 2000); // fades away after 2s
    };


// Filters
    const [typeFilter, setTypeFilter] = useState("");
    const [tagFilter, setTagFilter] = useState("");
    const [stockFilter, setStockFilter] = useState("");
    const [sortOption, setSortOption] = useState("");

// published dishes (derived, NOT state)
    const publishedDishes = dishes.filter(d => d.state === "PUBLISHED");

    const allTypes = Array.from(
        new Set(publishedDishes.map(d => d.dishType).filter(Boolean))
    );
    const allTags = Array.from(
        new Set(
            publishedDishes.flatMap(d => Array.isArray(d.foodTags) ? d.foodTags : d.foodTags ? [d.foodTags] : [])
        )
    ).sort();

    const filteredDishes = (() => {
        let filtered = dishes.filter(d => d.state === "PUBLISHED");

        if (typeFilter) filtered = filtered.filter(d => d.dishType === typeFilter);
        if (tagFilter) filtered = filtered.filter(d => d.foodTags?.includes(tagFilter));
        if (stockFilter === "in") filtered = filtered.filter(d => !d.outOfStock);
        if (stockFilter === "out") filtered = filtered.filter(d => d.outOfStock);

        if (sortOption === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
        if (sortOption === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);

        return filtered;
    })();

    const handleCheckout = () => {
        navigate('/customer/checkout', {state: {id}});

    }

    const hasUnavailableItems = basket.items.some((item) => {
      const dish = dishes.find((d) => d.id === item.dishId);
      return (
          !dish ||
          dish.outOfStock === true ||
          dish.state !== "PUBLISHED"
      );
    });

    if (isLoadingRestaurant || isLoadingDishes || isCheckingOpen || isLoadingPriceEvolution) {
        return <p>Loading...</p>;
    }

    if (isRestaurantError || !restaurant) {
        return <p>Restaurant not found.</p>;
    }


    return (

        <div style={{ width: "100%", margin: "0 auto", padding: "2rem" }}>
          {/* 1 & 2. Restaurant image + details */}

          {/* Restaurant Image */}
          <div
              style={{
                width: "100%",
                height: "320px",
                position: "relative",
                overflow: "hidden",
                borderRadius:"20px"
              }}
          >
            <img
                src={
                  Array.isArray(restaurant.pictureUrl) && restaurant.pictureUrl.length > 0
                      ? restaurant.pictureUrl[0]
                      : typeof restaurant.pictureUrl === "string"
                          ? restaurant.pictureUrl
                          : "https://www.pngkey.com/png/detail/360-3608307_placeholder-hotel-house.png"
                }
                alt={restaurant.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
            />

            {/* Image gradient */}
            <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                      "linear-gradient(to bottom, rgba(0,0,0,0.03) 30%, rgba(0,0,0,0.7) 100%)",
                }}
            />

            {/* Open / Closed badge */}
            <div
                style={{
                  position: "absolute",
                  top: "18px",
                  right: "18px",
                  padding: "7px 14px",
                  borderRadius: "20px",
                  backgroundColor: isOpen
                      ? "rgb(57,110,6)"
                      : "rgba(156,19,19,0.95)",
                  color: "#fff",
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  letterSpacing: "0.03em",
                  backdropFilter: "blur(6px)",
                }}
            >
              {isOpen ? "OPEN" : "CLOSED"}
            </div>

            {/* Restaurant name + address over image */}
            <div
                style={{
                  position: "absolute",
                  bottom: "20px",
                  left: "24px",
                  right: "24px",
                  color: "#fff",
                }}
            >
              <h1
                  style={{
                    margin: 0,
                    fontSize: "2rem",
                    fontWeight: 700,
                    letterSpacing: "-0.03em",
                    textShadow: "0 2px 8px rgba(0,0,0,0.3)",
                  }}
              >
                {restaurant.name}
              </h1>

              <p
                  style={{
                    margin: "6px 0 0",
                    fontSize: "0.95rem",
                    opacity: 0.92,
                    textShadow: "0 1px 5px rgba(0,0,0,0.3)",
                  }}
              >
                {restaurant.address?.street}, {restaurant.address?.city}
              </p>
            </div>
          </div>

          {/*Details*/}
          <div
              style={{
                width: "100%",
                borderRadius:"20px",
                overflow: "hidden",
              }}
          >

            {/* Restaurant Details */}
            <div
                style={{
                  paddingTop:"1rem"
                }}
            >
              {/* Delivery Estimate */}
              <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "1rem",
                    padding: "15px 17px",
                    marginBottom: "22px",
                    borderRadius: "14px",
                    backgroundColor: "#000000",

                  }}
              >
                <div>
                  <div
                      style={{
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        color: "#b9d69e",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        marginBottom: "4px",
                      }}
                  >
                    Delivery
                  </div>

                  <div
                      style={{
                        fontSize: "0.98rem",
                        fontWeight: 600,
                      }}
                  >
                    Estimated delivery time
                  </div>
                </div>

                <DeliveryEstimate
                    restaurantId={restaurant.id}
                    latitude={coordinates?.latitude}
                    longitude={coordinates?.longitude}
                />
              </div>

              {/* Restaurant information */}
              <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "1px",
                    backgroundColor: "#b9d69e",
                    borderRadius: "14px",
                    overflow:"hidden"

                  }}
              >
                {/* Cuisine */}
                <div
                    style={{
                      padding: "16px",
                      backgroundColor: "#000000",
                    }}
                >
                  <div
                      style={{
                        fontSize: "0.7rem",
                        color: "#b9d69e",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        marginBottom: "5px",
                      }}
                  >
                    Cuisine
                  </div>

                  <div
                      style={{
                        fontSize: "0.95rem",
                        fontWeight: 600,
                      }}
                  >
                    {restaurant.cuisineType}
                  </div>
                </div>

                {/* Location */}
                <div
                    style={{
                      padding: "16px",
                      backgroundColor: "#000000",
                    }}
                >
                  <div
                      style={{
                        fontSize: "0.7rem",
                        color: "#b9d69e",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        marginBottom: "5px",
                      }}
                  >
                    Location
                  </div>

                  <div
                      style={{
                        fontSize: "0.95rem",
                        fontWeight: 600,
                      }}
                  >
                    {restaurant.address?.city}
                  </div>
                </div>

                {/* Contact */}
                <div
                    style={{
                      padding: "16px",
                      backgroundColor: "#000000",
                      minWidth: 0,
                    }}
                >
                  <div
                      style={{
                        fontSize: "0.7rem",
                        color: "#b9d69e",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        marginBottom: "5px",
                      }}
                  >
                    Contact
                  </div>

                  <div
                      style={{
                        fontSize: "0.9rem",
                        fontWeight: 500,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                  >
                    {restaurant.email}
                  </div>
                </div>
              </div>
            </div>
          </div>

            {isDifferentRestaurant && (
                <div
                    style={{
                        backgroundColor: "#ffcc00",
                        color: "#000",
                        padding: "10px",
                        borderRadius: "8px",
                        marginTop: "1rem",
                        fontWeight: "bold",
                        textAlign: "center",
                    }}
                >
                    You already have items from another restaurant.
                    <br />
                    Please clear your cart or checkout before ordering here.
                </div>
            )}

            {!isOpen && (
                <div
                    style={{
                        backgroundColor: "#8b0000",
                        color: "white",
                        padding: "12px",
                        borderRadius: "10px",
                        marginTop: "1rem",
                        textAlign: "center",
                        fontWeight: "bold",
                    }}
                >
                    This restaurant is currently closed.
                    <br />
                    It will open again according to its schedule.
                </div>
            )}


          <div style={{ marginTop: "2rem" }}>
            <PriceEvolutionChart data={priceEvolution} />
          </div>


          {/* 3. Opening hours + Cart */}
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "2rem", gap: "2rem", alignItems: "flex-start" }}>
                {/* Opening hours */}
                <div style={{
                    flex: 1,
                    backgroundColor: "#000000",
                    padding: "1rem",
                    borderRadius: "20px",
                    maxHeight: "300px",
                    height: "270px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-start"
                }}>
                    <h3 style={{ marginBottom: "0.5rem" }}>Opening Hours</h3>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, flexGrow: 1 }}>
                        {Object.entries(restaurant.openingHours || {})
                            .sort(([a], [b]) =>
                                ["MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY","SUNDAY"].indexOf(a)
                                - ["MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY","SUNDAY"].indexOf(b))
                            .map(([day, hours]: any) => (
                                <li key={day} style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                                    <b>{day}</b>
                                    <span>{hours === "CLOSED" || hours === "00:00-00:00" ? "Closed" : hours}</span>
                                </li>
                            ))}
                    </ul>
                    <div style={{ marginTop: "auto", fontSize: "0.9rem", color: "#ccc" }}>
                        All times in local timezone
                    </div>
                </div>

              {/* Cart */}
              <div
                  style={{
                    flex: 1,
                    backgroundColor: "#000000",
                    padding: "1rem",
                    borderRadius: "20px",
                    maxHeight: "300px",
                    height: "270px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-start",
                    alignItems: "stretch",
                  }}
              >
                <h3>Your Cart</h3>

                <div style={{ flexGrow: 1, overflowY: "auto" }}>
                  {basket.activeRestaurantId === id || basket.isEmpty ? (
                      basket.isEmpty ? (
                          <p>No items added yet.</p>
                      ) : (
                          basket.items.map((item) => {
                            const dish = dishes.find(
                                (d) => d.id === item.dishId
                            );

                            const isUnavailable =
                                !dish ||
                                dish.outOfStock === true ||
                                dish.state !== "PUBLISHED";

                            let unavailableReason = "";

                            if (!dish) {
                              unavailableReason = "Dish is no longer available";
                            } else if (dish.outOfStock) {
                              unavailableReason = "Out of stock";
                            } else if (dish.state !== "PUBLISHED") {
                              unavailableReason = "Dish is no longer available";
                            }

                            return (
                                <div
                                    key={item.dishId}
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                      marginBottom: "8px",
                                      borderBottom: "1px solid #333",
                                      paddingBottom: "6px",
                                      opacity: isUnavailable ? 0.7 : 1,
                                    }}
                                >
                                  {/* Dish information */}
                                  <div style={{ flex: 1 }}>
                                    <strong>{item.name}</strong>

                                    <div
                                        style={{
                                          fontSize: "0.9rem",
                                          color: "#ccc",
                                        }}
                                    >
                                      {(
                                          item.price * item.quantity
                                      ).toFixed(2)}
                                      €
                                    </div>

                                    {isUnavailable && (
                                        <div
                                            style={{
                                              fontSize: "0.85rem",
                                              color: "#ff5c5c",
                                              fontWeight: "bold",
                                              marginTop: "2px",
                                            }}
                                        >
                                          {unavailableReason}
                                        </div>
                                    )}
                                  </div>

                                  {/* Quantity controls */}
                                  <div
                                      style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "6px",
                                      }}
                                  >
                                    <button
                                        onClick={() =>
                                            basket.decreaseQuantity(
                                                item.dishId
                                            )
                                        }
                                    >
                                      -
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        disabled={isUnavailable}
                                        onClick={() =>
                                            basket.increaseQuantity(
                                                item.dishId
                                            )
                                        }
                                        style={{
                                          cursor: isUnavailable
                                              ? "not-allowed"
                                              : "pointer",
                                          opacity: isUnavailable ? 0.5 : 1,
                                        }}
                                    >
                                      +
                                    </button>
                                  </div>

                                  {/* Remove */}
                                  <button
                                      onClick={() =>
                                          basket.removeItem(item.dishId)
                                      }
                                      style={{
                                        background: "transparent",
                                        color: "#ff5c5c",
                                        border: "none",
                                        cursor: "pointer",
                                      }}
                                  >
                                    ✕
                                  </button>
                                </div>
                            );
                          })
                      )
                  ) : (
                      <p
                          style={{
                            textAlign: "center",
                            color: "#f8c600",
                          }}
                      >
                        Cart belongs to another restaurant.
                        <br />
                        Clear that first then you can add other stuff
                      </p>
                  )}
                </div>

                {/* Clear Cart */}
                {!basket.isEmpty && (
                    <button
                        onClick={basket.clearBasket}
                        style={{
                          marginTop: "0.5rem",
                          background: "transparent",
                          color: "#ff5c5c",
                          border: "1px solid #ff5c5c",
                          borderRadius: "6px",
                          padding: "0.3rem",
                          cursor: "pointer",
                        }}
                    >
                      Clear Cart
                    </button>
                )}

                {/* Checkout */}
                <button
                    disabled={
                        basket.isEmpty ||
                        !isOpen ||
                        isDifferentRestaurant ||
                        hasUnavailableItems
                    }
                    onClick={handleCheckout}
                    style={{
                      width: "100%",
                      marginTop: "0.5rem",
                      backgroundColor:
                          basket.isEmpty ||
                          !isOpen ||
                          isDifferentRestaurant ||
                          hasUnavailableItems
                              ? "#555"
                              : "#335e0a",
                      color: "#ffffff",
                      border: "none",
                      borderRadius: "8px",
                      padding: "0.5rem 1rem",
                      cursor:
                          basket.isEmpty ||
                          !isOpen ||
                          isDifferentRestaurant ||
                          hasUnavailableItems
                              ? "not-allowed"
                              : "pointer",
                    }}
                >
                  {hasUnavailableItems
                      ? "Remove unavailable items"
                      : `Checkout (${basket.total.toFixed(2)}€)`}
                </button>
              </div>
            </div>

            <h1>Menu</h1>
            {/* 4. Dish Filters */}
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "2rem", marginBottom: "1rem" }}>
                {/* Dish Type */}
                <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    style={{ padding: "0.5rem 1rem", borderRadius: "50px", border: "3px solid black", cursor: "pointer" }}
                >
                    <option value="">All Food Types</option>
                    {allTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>

                {/* Tag */}
                <select
                    value={tagFilter}
                    onChange={(e) => setTagFilter(e.target.value)}
                    style={{ padding: "0.5rem 1rem", borderRadius: "50px", border: "3px solid black", cursor: "pointer" }}
                >
                    <option value="">All Food Tags</option>
                    {allTags.map(t => <option key={t} value={t}>{t}</option>)}
                </select>

                {/* Stock */}
                <select
                    value={stockFilter}
                    onChange={(e) => setStockFilter(e.target.value)}
                    style={{ padding: "0.5rem 1rem", borderRadius: "50px", border: "3px solid black", cursor: "pointer" }}
                >
                    <option value="">All Stock</option>
                    <option value="in">In Stock</option>
                    <option value="out">Out of Stock</option>
                </select>

                {/* Sorting */}
                <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    style={{ padding: "0.5rem 1rem", borderRadius: "50px", border: "3px solid black", cursor: "pointer" }}
                >
                    <option value="">Sort</option>
                    <option value="price-asc">Price: Low → High</option>
                    <option value="price-desc">Price: High → Low</option>
                </select>
            </div>

            {/* 5. Menu / Dishes Grid */}
            <RestaurantMenu
                dishes={filteredDishes}
                onAddToCart={(dish) => {
                    try {
                        basket.addItem(dish);
                        showAddToast(`${dish.name} added to cart`);
                    } catch {}
                }}
                disableAdd={disableAddToCart}
            />



            {showToast && (
                <div className={styles.toastContainer}>
                    {toastMessage}
                </div>
            )}



        </div>
    );
}

