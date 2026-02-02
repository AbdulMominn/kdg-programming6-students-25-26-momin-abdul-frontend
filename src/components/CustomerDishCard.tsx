
import styles from "../styles/customer-dishcard.module.css";

type Dish = {
    id: string;
    name: string;
    dishType?: string;
    foodTags?: string | string[];
    price: number;
    pictureUrl?: string;
    state: string;
    outOfStock: boolean;
};

type RestaurantMenuProps = {
    dishes: Dish[];
    onAddToCart: (dish: Dish) => void;
    disableAdd: boolean;
};

export default function RestaurantMenu({ dishes, onAddToCart, disableAdd }: RestaurantMenuProps) {
    return (
        <div className={styles.menuGrid}>
            {dishes.map((dish) => {
                const isOutOfStock = dish.outOfStock;

                // Convert foodTags array to string if needed
                const tags =
                    Array.isArray(dish.foodTags) ? dish.foodTags.join(", ") : dish.foodTags;

                return (
                    <div key={dish.id} className={styles.dishCard} style={{
                        backgroundImage: ` linear-gradient(180deg, rgba(28, 27, 27, 0.20),rgb(0, 0, 0)),
                        url(${dish.pictureUrl || "https://via.placeholder.com/150"})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        filter: isOutOfStock ? "grayscale(80%) brightness(60%)" : "none",
                    }}>

                        {isOutOfStock && (
                            <div className={styles.outOfStockOverlay}>Out of Stock</div>
                        )}

                        <div style={{textAlign:"left"}}>
                            <h2>{dish.name}</h2>
                            <h2>{dish.price}€</h2>
                            <p className={styles.foodTag}>{tags?.toLowerCase()}</p>
                        </div>
                        <button
                            disabled={isOutOfStock || disableAdd}
                            onClick={() => onAddToCart(dish)}
                            className={isOutOfStock || disableAdd ? styles.disabledBtn : ""}
                        >
                            {isOutOfStock
                                ? "Out of Stock"
                                : disableAdd
                                    ? "Restaurant Closed"
                                    : "Add to Cart"}
                        </button>


                        {isOutOfStock && (
                            <p className={styles.outOfStockText}>
                                This product is out of stock
                            </p>
                        )}
                    </div>
                );
            })}
        </div>
    );
}