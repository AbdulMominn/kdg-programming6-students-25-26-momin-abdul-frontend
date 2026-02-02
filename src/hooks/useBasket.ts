import { useEffect, useState } from "react";

export type BasketItem = {
    dishId: string;
    name: string;
    price: number;
    quantity: number;
    restaurantId: string;
};

const STORAGE_KEY = "basket";

function loadBasket(): BasketItem[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
}

function saveBasket(items: BasketItem[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function useBasket(restaurantId?: string) {
    const [items, setItems] = useState<BasketItem[]>(loadBasket);
    const activeRestaurantId =
        items.length > 0 ? items[0].restaurantId : null;


    useEffect(() => {
        saveBasket(items);
    }, [items]);

    const addItem = (dish: {
        id: string;
        name: string;
        price: number;
    }) => {
        setItems(prev => {
            // restaurant safety
            if (prev.length > 0 && prev[0].restaurantId !== restaurantId) {
                throw new Error("Different restaurant");
            }

            const existing = prev.find(i => i.dishId === dish.id);

            if (existing) {
                return prev.map(i =>
                    i.dishId === dish.id
                        ? { ...i, quantity: i.quantity + 1 }
                        : i
                );
            }

            return [
                ...prev,
                {
                    dishId: dish.id,
                    name: dish.name,
                    price: dish.price,
                    quantity: 1,
                    restaurantId: restaurantId!,
                },
            ];
        });
    };

    const increaseQuantity = (dishId: string) => {
        setItems(prev =>
            prev.map(item =>
                item.dishId === dishId
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    const decreaseQuantity = (dishId: string) => {
        setItems(prev =>
            prev
                .map(item =>
                    item.dishId === dishId
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter(item => item.quantity > 0)
        );
    };

    const removeItem = (dishId: string) => {
        setItems(prev => prev.filter(i => i.dishId !== dishId));
    };

    const clearBasket = () => setItems([]);

    const total = items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
    );

    return {
        items,
        addItem,
        increaseQuantity,
        decreaseQuantity,
        removeItem,
        clearBasket,
        total,
        isEmpty: items.length === 0,
        activeRestaurantId,
    };
}
