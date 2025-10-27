import { useEffect, useState } from "react";
import {
    getOwnerRestaurant,
    createRestaurant,
    getRestaurantDishes,
    addDish,
    publishDish,
    unpublishDish,
    markDishOutOfStock,
    markDishBackInStock,
} from "../services/apiBackend";

export default function OwnerRestaurant() {
    const [restaurant, setRestaurant] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);
    const [dishes, setDishes] = useState<any[]>([]);
    const [form, setForm] = useState({
        name: "",
        address: { street: "", postalCode: "", city: "", country: "" },
        email: "",
        pictureUrl: "",
        cuisineType: "",
        preparation_time: 0,
        openingHours: {},
    });

    const [newDish, setNewDish] = useState({ name: "", price: 0, type: "", tags: "", picture: "" });

    useEffect(() => {
        getOwnerRestaurant()
            .then((r) => {
                setRestaurant(r);
                if (r?.id) loadDishes(r.id);
            })
            .catch(() => setRestaurant(null))
            .finally(() => setLoading(false));
    }, []);

    function loadDishes(restaurantId: string) {
        getRestaurantDishes(restaurantId).then(setDishes).catch(console.error);
    }

    async function handleCreateRestaurant() {
        await createRestaurant(form);
        const res = await getOwnerRestaurant();
        setRestaurant(res);
    }

    async function handleAddDish() {
        if (!restaurant) return;
        await addDish(restaurant.id, newDish);
        loadDishes(restaurant.id);
        setNewDish({ name: "", price: 0, type: "", tags: "", picture: "" });
    }

    if (loading) return <p>Loading...</p>;

    if (!restaurant)
        return (
            <div style={{ textAlign: "center", marginTop: "10%" }}>
                <h1>You don’t have a restaurant yet</h1>
                <p>Create your restaurant to continue</p>

                <div style={{ margin: "1rem auto", width: "300px", textAlign: "left" }}>
                    <input
                        placeholder="Restaurant name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        style={{ width: "100%", marginBottom: "0.5rem" }}
                    />
                    <input
                        placeholder="Email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        style={{ width: "100%", marginBottom: "0.5rem" }}
                    />
                    <input
                        placeholder="Picture URL"
                        value={form.pictureUrl}
                        onChange={(e) => setForm({ ...form, pictureUrl: e.target.value })}
                        style={{ width: "100%", marginBottom: "0.5rem" }}
                    />
                    <input
                        placeholder="Cuisine type"
                        value={form.cuisineType}
                        onChange={(e) => setForm({ ...form, cuisineType: e.target.value })}
                        style={{ width: "100%", marginBottom: "0.5rem" }}
                    />
                    <input
                        type="number"
                        placeholder="Preparation time (mins)"
                        value={form.preparation_time}
                        onChange={(e) => setForm({ ...form, preparation_time: +e.target.value })}
                        style={{ width: "100%", marginBottom: "0.5rem" }}
                    />
                    <button
                        onClick={handleCreateRestaurant}
                        style={{
                            padding: "0.5rem 1rem",
                            borderRadius: "9999px",
                            border: "none",
                            backgroundColor: "#eee",
                            cursor: "pointer",
                        }}
                    >
                        Create Restaurant
                    </button>
                </div>
            </div>
        );

    return (
        <div style={{ padding: "2rem" }}>
            <h1>{restaurant.name}</h1>
            <p>{restaurant.email}</p>

            <h2>Dishes</h2>
            <div>
                {dishes.map((d) => (
                    <div
                        key={d.id}
                        style={{
                            border: "1px solid #ccc",
                            padding: "1rem",
                            borderRadius: "10px",
                            marginBottom: "1rem",
                        }}
                    >
                        <p>
                            <b>{d.name}</b> - ${d.price}
                        </p>
                        <button onClick={() => publishDish(restaurant.id, d.id)}>Publish</button>
                        <button onClick={() => unpublishDish(restaurant.id, d.id)}>Unpublish</button>
                        <button onClick={() => markDishOutOfStock(restaurant.id, d.id)}>Out of stock</button>
                        <button onClick={() => markDishBackInStock(restaurant.id, d.id)}>Back in stock</button>
                    </div>
                ))}
            </div>

            <h2>Add Dish</h2>
            <div style={{ display: "flex", flexDirection: "column", maxWidth: "300px" }}>
                <input
                    placeholder="Name"
                    value={newDish.name}
                    onChange={(e) => setNewDish({ ...newDish, name: e.target.value })}
                />
                <input
                    type="number"
                    placeholder="Price"
                    value={newDish.price}
                    onChange={(e) => setNewDish({ ...newDish, price: +e.target.value })}
                />
                <input
                    placeholder="Type"
                    value={newDish.type}
                    onChange={(e) => setNewDish({ ...newDish, type: e.target.value })}
                />
                <input
                    placeholder="Tags"
                    value={newDish.tags}
                    onChange={(e) => setNewDish({ ...newDish, tags: e.target.value })}
                />
                <input
                    placeholder="Picture URL"
                    value={newDish.picture}
                    onChange={(e) => setNewDish({ ...newDish, picture: e.target.value })}
                />
                <button onClick={handleAddDish}>Add Dish</button>
            </div>
        </div>
    );
}
