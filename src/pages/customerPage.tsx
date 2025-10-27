import { useEffect, useState } from "react";
import { getAllRestaurants } from "../services/apiBackend";
import RestaurantCard from "../components/RestaurantCard";

export default function CustomerPage() {
  const [restaurants, setRestaurants] = useState<any[]>([]);

  useEffect(() => {
    getAllRestaurants()
      .then((data) => setRestaurants(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>All Restaurants</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {restaurants.map((r) => (
          <RestaurantCard key={r.id} restaurant={r} />
        ))}
      </div>
    </div>
  );
}
