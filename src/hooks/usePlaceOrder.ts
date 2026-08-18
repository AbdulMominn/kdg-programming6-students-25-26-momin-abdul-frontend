import { useState } from "react";
import { placeOrder } from "../services/orderApi.ts";
import type { PlaceOrderRequest } from "../model/requests";
import type { PaymentSessionResponse } from "../model/models";

export function usePlaceOrder() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);


    const handlePlaceOrder = async (payload: PlaceOrderRequest): Promise<PaymentSessionResponse | null> => {
        setLoading(true);
        setError(null);

        try {
            const session = await placeOrder(payload);
            return session;
        } catch (err: any) {
            setError(err.message || "Failed to place order");
            console.error("Place order error:", err);
            return null;
        } finally {
            setLoading(false);
        }
    };

    return {
        handlePlaceOrder,
        loading,
        error
    };
}