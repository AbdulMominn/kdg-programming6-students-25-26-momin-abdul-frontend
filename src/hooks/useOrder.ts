import { useQuery } from "@tanstack/react-query";
import { getOrder } from "../services/orderApi";
import type {Order} from "../model/models.ts";

export function useOrder(orderId: string) {

    return useQuery<Order>({
        queryKey: ["order", orderId],
        queryFn: () => getOrder(orderId),
        enabled: !!orderId,
        refetchInterval: 5000,
    });
}