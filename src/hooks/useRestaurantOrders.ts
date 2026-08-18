import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
    getPendingOrders,
    getActiveOrders,
    acceptOrder,
    rejectOrder,
    markReady
} from "../services/orderApi";
import type { Order } from "../model/models";

/* ========================= */
/* Pending Orders */
/* ========================= */

export function usePendingOrders(restaurantId: string) {
    return useQuery<Order[]>({
        queryKey: ["pendingOrders", restaurantId],
        queryFn: () => getPendingOrders(restaurantId),
        enabled: !!restaurantId,
        refetchInterval: 5000, // auto refresh every 5s
    });
}

/* ========================= */
/* Active Orders */
/* ========================= */

export function useActiveOrders(restaurantId: string) {
    return useQuery<Order[]>({
        queryKey: ["activeOrders", restaurantId],
        queryFn: () => getActiveOrders(restaurantId),
        enabled: !!restaurantId,
        refetchInterval: 5000,
    });
}

/* ========================= */
/* Accept Order */
/* ========================= */

export function useAcceptOrder() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ restaurantId, orderId }: { restaurantId: string; orderId: string }) =>
            acceptOrder(restaurantId, orderId),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ["pendingOrders", variables.restaurantId] });
            queryClient.invalidateQueries({ queryKey: ["activeOrders", variables.restaurantId] });
        },
    });
}

/* ========================= */
/* Reject Order */
/* ========================= */

export function useRejectOrder() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
                         restaurantId,
                         orderId,
                         reason
                     }: {
            restaurantId: string;
            orderId: string;
            reason: string;
        }) => rejectOrder(restaurantId, orderId, reason),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ["pendingOrders", variables.restaurantId] });
        },
    });
}

/* ========================= */
/* Mark Ready */
/* ========================= */

export function useMarkReady() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ restaurantId, orderId }: { restaurantId: string; orderId: string }) =>
            markReady(restaurantId, orderId),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ["activeOrders", variables.restaurantId] });
        },
    });
}