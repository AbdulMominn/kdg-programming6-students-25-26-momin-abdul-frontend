import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    manuallyCloseRestaurant,
    manuallyOpenRestaurant,
    resetRestaurantStatus,
    checkRestaurantOpen,
} from "../services/apiBackend";
import {useContext} from "react";
import SecurityContext from "../context/SecurityContext.ts";

export function useRestaurantStatus(restaurantId?: string) {
    const queryClient = useQueryClient();
    const { isInitialised, isAuthenticated } =
        useContext(SecurityContext);

    // ✅ Query: is restaurant open?
    const openStatusQuery = useQuery({
        queryKey: ["restaurant-open-status", restaurantId],
        queryFn: () => checkRestaurantOpen(restaurantId!),
        enabled: !!restaurantId && isInitialised && isAuthenticated(),
        refetchInterval: 5000,
    });

    // ✅ Mutation: manual close
    const manualClose = useMutation({
        mutationFn: () => manuallyCloseRestaurant(restaurantId!),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["restaurant-open-status", restaurantId],
            });
        },
    });

    // ✅ Mutation: manual open
    const manualOpen = useMutation({
        mutationFn: () => manuallyOpenRestaurant(restaurantId!),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["restaurant-open-status", restaurantId],
            });
        },
    });

    // ✅ Mutation: reset to automatic
    const resetManualStatus = useMutation({
        mutationFn: () => resetRestaurantStatus(restaurantId!),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["restaurant-open-status", restaurantId],
            });
        },
    });

    return {
        // query
        isOpen: openStatusQuery.data ?? false,
        isChecking: openStatusQuery.isLoading,

        // mutations
        manualClose,
        manualOpen,
        resetManualStatus,
    };
}
