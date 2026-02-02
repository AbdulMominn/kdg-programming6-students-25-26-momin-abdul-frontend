import {useQuery} from "@tanstack/react-query";
import {getRestaurantDishes} from "../services/customerApi.ts";


export function useRestaurantDishes(id?: string) {
    return useQuery({
        queryKey: ['dishes', id],
        queryFn: () => getRestaurantDishes(id!),
        enabled: !!id,
        refetchInterval: 5000,
    });
}