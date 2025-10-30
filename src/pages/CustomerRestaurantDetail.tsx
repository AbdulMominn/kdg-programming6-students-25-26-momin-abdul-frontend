import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRestaurantById, getRestaurantDishes, checkRestaurantOpen } from "../services/customerApi";


export default function CustomerRestaurantDetail() {
    const { id } = useParams();
    const [restaurant, setRestaurant] = useState<any>(null);
    const [dishes, setDishes] = useState<any[]>([]);
    const [filteredDishes, setFilteredDishes] = useState<any[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Filters
    const [typeFilter, setTypeFilter] = useState<string>("");
    const [tagFilter, setTagFilter] = useState<string>("");
    const [stockFilter, setStockFilter] = useState<string>(""); // "", "in", "out"
    const [sortOption, setSortOption] = useState<string>(""); // "", "price-asc", "price-desc"

    const [allTypes, setAllTypes] = useState<string[]>([]);
    const [allTags, setAllTags] = useState<string[]>([]);

    useEffect(() => {
        if (!id) return;

        const loadData = async () => {
            try {
                setLoading(true);
                setError(null);

                const restaurantData = await getRestaurantById(id);
                setRestaurant(restaurantData);

                const ds = await getRestaurantDishes(id);
                const publishedDishes = ds.filter((d: any) => d.state === "PUBLISHED");
                setDishes(publishedDishes);
                setFilteredDishes(publishedDishes);

                // extract all types and tags for filters
                const typeSet = new Set<string>();
                publishedDishes.forEach(d => {
                    if (d.dishType) typeSet.add(d.dishType.toString());
                });
                setAllTypes(Array.from(typeSet));
                const tagsSet = new Set<string>();
                publishedDishes.forEach(d => {
                    if (d.foodTags) tagsSet.add(d.foodTags.toString());
                });
                setAllTags(Array.from(tagsSet).sort());

                const open = await checkRestaurantOpen(id);
                setIsOpen(open);
            } catch (err: any) {
                console.error(err);
                setError(err.message || "Something went wrong");
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [id]);

    // Apply dish filters whenever filter state changes
    useEffect(() => {
        let filtered = [...dishes];

        if (typeFilter) filtered = filtered.filter(d => d.dishType === typeFilter);
        if (tagFilter) filtered = filtered.filter(d => d.foodTags?.includes(tagFilter));
        if (stockFilter === "in") filtered = filtered.filter(d => !d.outOfStock);
        if (stockFilter === "out") filtered = filtered.filter(d => d.outOfStock);

        if (sortOption === "price-asc") filtered.sort((a, b) => a.price - b.price);
        if (sortOption === "price-desc") filtered.sort((a, b) => b.price - a.price);

        setFilteredDishes(filtered);
    }, [typeFilter, tagFilter, stockFilter, sortOption, dishes]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
    if (!restaurant) return <p>Restaurant not found.</p>;

    return (

        <div style={{ width: "100%", margin: "0 auto", padding: "2rem" }}>
            {/* 1. Banner image */}
            <div style={{ width: "100%", borderRadius: "10px", overflow: "hidden" }}>
                <img
                    src={
                        Array.isArray(restaurant.pictureUrl) && restaurant.pictureUrl.length > 0
                            ? restaurant.pictureUrl[0]
                            : typeof restaurant.pictureUrl === "string"
                                ? restaurant.pictureUrl
                                : "https://www.pngkey.com/png/detail/360-3608307_placeholder-hotel-house.png"
                    }
                    alt={restaurant.name}
                    style={{ width: "100%", height: "300px", objectFit: "cover" }}
                />
            </div>

            {/* 2. Restaurant basic info */}
            <div style={{ marginTop: "1rem" }}>
                <h1>{restaurant.name}</h1>
                <p><strong>Contact Email:</strong> {restaurant.email}</p>
                <p>{restaurant.address?.street}, {restaurant.address?.city}</p>
                <p><strong>Cuisine:</strong> {restaurant.cuisineType}</p>

                <div style={{
                    padding: "6px 12px",
                    borderRadius: "20px",
                    display: "inline-block",
                    backgroundColor: isOpen ? "green" : "red",
                    color: "white",
                    marginTop: "8px"
                }}>
                    {isOpen ? "OPEN" : "CLOSED"}
                </div>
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

                {/* Cart Sidebar */}
                <div style={{
                    flex: 1,
                    backgroundColor: "#000000",
                    padding: "1rem",
                    borderRadius: "20px",
                    maxHeight: "300px",
                    height: "270px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-start",
                    alignItems: "stretch"
                }}>
                    <h3>Your Cart</h3>
                    <div style={{ flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                        <p>No items added yet.</p>
                    </div>
                    <button
                        style={{
                            width: "100%",
                            marginTop: "1rem",
                            backgroundColor: "#335e0a",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            padding: "0.5rem 1rem",
                            cursor: "pointer",
                        }}
                        disabled
                    >
                        Checkout
                    </button>
                </div>
            </div>

            <h2>Menu</h2>
            {/* 4. Dish Filters */}
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "2rem", marginBottom: "1rem" }}>
                {/* Dish Type */}
                <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    style={{ padding: "0.5rem 1rem", borderRadius: "50px", border: "1px solid #ccc", cursor: "pointer" }}
                >
                    <option value="">All Food Types</option>
                    {allTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>

                {/* Tag */}
                <select
                    value={tagFilter}
                    onChange={(e) => setTagFilter(e.target.value)}
                    style={{ padding: "0.5rem 1rem", borderRadius: "50px", border: "1px solid #ccc", cursor: "pointer" }}
                >
                    <option value="">All Food Tags</option>
                    {allTags.map(t => <option key={t} value={t}>{t}</option>)}
                </select>

                {/* Stock */}
                <select
                    value={stockFilter}
                    onChange={(e) => setStockFilter(e.target.value)}
                    style={{ padding: "0.5rem 1rem", borderRadius: "50px", border: "1px solid #ccc", cursor: "pointer" }}
                >
                    <option value="">All Stock</option>
                    <option value="in">In Stock</option>
                    <option value="out">Out of Stock</option>
                </select>

                {/* Sorting */}
                <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    style={{ padding: "0.5rem 1rem", borderRadius: "50px", border: "1px solid #ccc", cursor: "pointer" }}
                >
                    <option value="">Sort</option>
                    <option value="price-asc">Price: Low → High</option>
                    <option value="price-desc">Price: High → Low</option>
                </select>
            </div>


            {/* 5. Menu / Dishes Grid */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "flex-start" }}>
                {filteredDishes.map((dish) => {
                    const isOutOfStock = dish.outOfStock === true;
                    return (
                        <div key={dish.id} style={{
                            flex: "1 1 220px",
                            maxWidth: "250px",
                            backgroundColor:"rgb(0,0,0)",
                            borderRadius: "20px",
                            padding: "1rem",
                            textAlign: "center",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            position: "relative"
                        }}>
                            <div style={{ position: "relative", width: "100%" }}>
                                <img
                                    src={dish.pictureUrl || "https://via.placeholder.com/150"}
                                    alt={dish.name}
                                    style={{
                                        width: "100%",
                                        height: "160px",
                                        objectFit: "cover",
                                        borderRadius: "8px",
                                        filter: isOutOfStock ? "grayscale(80%) brightness(60%)" : "none"
                                    }}
                                />
                                {isOutOfStock && (
                                    <div style={{
                                        position: "absolute",
                                        top: 0,
                                        left: 0,
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "8px",
                                        backgroundColor: "rgba(0,0,0,0.4)",
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        color: "white",
                                        fontWeight: "bold"
                                    }}>
                                        Out of Stock
                                    </div>
                                )}
                            </div>

                            <h4 style={{ marginBottom: "0.5rem" }}>{dish.name}</h4>
                            <p style={{ marginBottom: "0.7rem" }}>€{dish.price}</p>
                            <p style={{backgroundColor: "rgb(51,94,10)", borderRadius:"20px", padding:"5px"}}>{dish.foodTags}</p>
                            <button
                                style={{
                                    backgroundColor: isOutOfStock ? "#999" : "#335e0a",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "6px",
                                    padding: "0.4rem 0.8rem",
                                    cursor: isOutOfStock ? "not-allowed" : "pointer",
                                }}
                                disabled={isOutOfStock}
                            >
                                Add to Cart
                            </button>
                            {isOutOfStock && <p style={{ marginTop: "0.5rem", color: "#ccc", fontSize: "0.9rem" }}>This product is out of stock</p>}
                        </div>
                    )
                })}
            </div>


        </div>
    );
}

