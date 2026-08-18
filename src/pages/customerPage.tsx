import { useState } from "react";
import { useRestaurantsWithOpenStatus } from "../hooks/useRestaurantWithOpenStatus.ts";
import RestaurantCard from "../components/RestaurantCard";
import styles from "../styles/customer-restaurants.module.css";

export default function CustomerPage() {
    const [cuisineFilter, setCuisineFilter] = useState("");
    const [cityFilter, setCityFilter] = useState("");
    const [openNowFilter, setOpenNowFilter] = useState<boolean | null>(null);
    const [priceRangeFilter, setPriceRangeFilter] = useState("");

    const { restaurants, openStatuses, isLoading, isError, error } = useRestaurantsWithOpenStatus();

    // Unique cuisines & cities
    const allCuisines = Array.from(new Set(restaurants.map(r => r.cuisineType))).sort();
    const allCities = Array.from(new Set(restaurants.map(r => r.address?.city))).sort();

    if (isLoading) return <p>Loading restaurants...</p>;
    if (isError) return <p style={{ color: "red" }}>Error: {(error as any)?.message || "Failed to load restaurants"}</p>;

    return (
        <div className={styles.container}>
            <h1>All Restaurants</h1>

            {/* Filters */}
            <div className={styles.filters}>
                <select value={cuisineFilter} onChange={e => setCuisineFilter(e.target.value)} className={`${styles.select} ${styles.cuisineSelect}`}>
                    <option value="">All Cuisines</option>
                    {allCuisines.map(c => <option key={c} value={c}>{c}</option>)}
                </select>

                <select value={cityFilter} onChange={e => setCityFilter(e.target.value)} className={styles.select}>
                    <option value="">All Cities</option>
                    {allCities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>

                <select
                    value={openNowFilter === null ? "" : openNowFilter ? "true" : "false"}
                    onChange={e => {
                        const val = e.target.value;
                        setOpenNowFilter(val === "" ? null : val === "true");
                    }}
                    className={styles.select}
                >
                    <option value="">All Status</option>
                    <option value="true">Open Now</option>
                    <option value="false">Closed</option>
                </select>

              <select value={priceRangeFilter} onChange={e => setPriceRangeFilter(e.target.value)} className={styles.select}>
                <option value="">All Price Ranges</option>
                <option value="cheap">€ (Cheap &lt; €10)</option>
                <option value="regular">€€ (Regular €11-€30)</option>
                <option value="expensive">€€€ (Expensive €31-€60)</option>
                <option value="premium">€€€€ (Premium &gt; €60)</option>
              </select>

            </div>

            {/* Restaurant List */}
            <div className={styles.restaurantList}>
                {restaurants
                    .filter(r => !cuisineFilter || r.cuisineType === cuisineFilter)
                    .filter(r => !cityFilter || r.address?.city === cityFilter)
                    .filter(r => !priceRangeFilter || r.priceRange === priceRangeFilter)
                    .map((r, idx) => {
                        const isOpen = openStatuses?.[idx];

                        // If open status not loaded yet, skip filtering
                        if (openNowFilter !== null && isOpen !== undefined && isOpen !== openNowFilter) return null;

                        return <RestaurantCard key={r.id} restaurant={{ ...r, isOpen }} />;
                    })}
            </div>
        </div>
    );
}