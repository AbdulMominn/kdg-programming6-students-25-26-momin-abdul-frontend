import { useQuery } from "@tanstack/react-query";
import { getAllRestaurants, checkCustomerRestaurantOpenStatus } from "../services/customerApi.ts";

export function useRestaurantsWithOpenStatus() {
    // 1️⃣ Fetch all restaurants
    const { data: restaurants = [], isLoading, isError, error } = useQuery({
        queryKey: ["restaurants"],
        queryFn: getAllRestaurants,
    });

    // 2️⃣ Fetch open status for all restaurants in parallel
    const openStatusesQuery = useQuery({
        queryKey: ["restaurants-open-status", restaurants.map(r => r.id)],
        queryFn: async () => {
            const statuses = await Promise.all(
                restaurants.map(r => checkCustomerRestaurantOpenStatus(r.id))
            );
            return statuses; // array of booleans aligned with restaurants
        },
        enabled: restaurants.length > 0, // only run after restaurants are loaded
        refetchInterval: 5000
    });

    return {
        restaurants,
        openStatuses: openStatusesQuery.data,
        isLoading: isLoading || openStatusesQuery.isLoading,
        isError: isError || openStatusesQuery.isError,
        error: error || openStatusesQuery.error,
    };
}