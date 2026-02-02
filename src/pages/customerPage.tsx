import { useEffect, useState } from "react";
import { getAllRestaurants, checkRestaurantOpen } from "../services/customerApi";
import RestaurantCard from "../components/RestaurantCard";


export default function CustomerPage() {
    const [restaurants, setRestaurants] = useState<any[]>([]);
    const [filteredRestaurants, setFilteredRestaurants] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Filter states
    const [cuisineFilter, setCuisineFilter] = useState<string>("");
    const [cityFilter, setCityFilter] = useState<string>("");
    const [openNowFilter, setOpenNowFilter] = useState<boolean | null>(null);


    const [allCuisines, setAllCuisines] = useState<string[]>([]);
    const [allCities, setAllCities] = useState<string[]>([]);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const data = await getAllRestaurants();

                // get unique cuisines and cities
                const cuisines = Array.from(new Set(data.map((r: any) => r.cuisineType))).sort();
                const cities = Array.from(new Set(data.map((r: any) => r.address?.city))).sort();
                setAllCuisines(cuisines);
                setAllCities(cities);

                // if openNowFilter is applied, check which restaurants are open
                const openStatusPromises = data.map(async (r: any) => {
                    const open = await checkRestaurantOpen(r.id);
                    return { ...r, isOpen: open };
                });

                const dataWithOpenStatus = await Promise.all(openStatusPromises);

                setRestaurants(dataWithOpenStatus);
                setFilteredRestaurants(dataWithOpenStatus);
            } catch (err: any) {
                console.error(err);
                setError(err.message || "Failed to load restaurants");
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    // Apply filters whenever filter state changes
    useEffect(() => {
        let filtered = [...restaurants];
        if (cuisineFilter) filtered = filtered.filter(r => r.cuisineType === cuisineFilter);
        if (cityFilter) filtered = filtered.filter(r => r.address?.city === cityFilter);
        if (openNowFilter !== null) filtered = filtered.filter(r => r.isOpen === openNowFilter);

        setFilteredRestaurants(filtered);
    }, [cuisineFilter, cityFilter, openNowFilter, restaurants]);

    if (loading) return <p>Loading restaurants...</p>;
    if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

    return (
        <div style={{ padding: "2rem" }}>
            <h1>All Restaurants</h1>

            {/* Filters */}
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
                {/* Cuisine */}
                <select
                    value={cuisineFilter}
                    onChange={(e) => setCuisineFilter(e.target.value)}
                    style={{
                        padding: "0.5rem 1rem",
                        borderRadius: "50px",
                        border: "1px solid #ccc",
                        cursor: "pointer",
                        minWidth: "150px"
                    }}
                >
                    <option value="">All Cuisines</option>
                    {allCuisines.map((cuisine) => (
                        <option key={cuisine} value={cuisine}>{cuisine}</option>
                    ))}
                </select>

                {/* City */}
                <select
                    value={cityFilter}
                    onChange={(e) => setCityFilter(e.target.value)}
                    style={{
                        padding: "0.5rem 1rem",
                        borderRadius: "50px",
                        border: "1px solid #ccc",
                        cursor: "pointer",
                        minWidth: "120px"
                    }}
                >
                    <option value="">All Cities</option>
                    {allCities.map((city) => (
                        <option key={city} value={city}>{city}</option>
                    ))}
                </select>

                {/* Open Now */}
                <select
                    value={openNowFilter === null ? "" : openNowFilter ? "true" : "false"}
                    onChange={(e) => {
                        const val = e.target.value;
                        if (val === "") setOpenNowFilter(null);
                        else setOpenNowFilter(val === "true");
                    }}
                    style={{
                        padding: "0.5rem 1rem",
                        borderRadius: "50px",
                        border: "1px solid #ccc",
                        cursor: "pointer",
                        minWidth: "120px"
                    }}
                >
                    <option value="">All Status</option>
                    <option value="true">Open Now</option>
                    <option value="false">Closed</option>
                </select>
            </div>

            {/* Restaurant List */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
                {filteredRestaurants.map((r) => (
                    <RestaurantCard key={r.id} restaurant={r} />
                ))}
            </div>
        </div>
    );
}
