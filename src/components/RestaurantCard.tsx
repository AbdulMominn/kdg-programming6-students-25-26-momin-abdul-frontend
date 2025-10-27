export default function RestaurantCard({ restaurant }: { restaurant: any }) {
    return (
        <div
            style={{
                border: "1px solid #ddd",
                borderRadius: "15px",
                padding: "1rem",
                width: "250px",
            }}
        >
            <img
                src={restaurant.pictureUrl || "https://via.placeholder.com/250x150"}
                alt={restaurant.name}
                style={{ width: "100%", borderRadius: "10px" }}
            />
            <h3>{restaurant.name}</h3>
            <p>{restaurant.cuisineType}</p>
            <p>{restaurant.address?.city}</p>
        </div>
    );
}
