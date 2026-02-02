import {useQuery} from "@tanstack/react-query";
import {getRestaurantDishes} from "../services/apiBackend.ts";


export function useOwnerRestaurantDishes(id?: string) {
    return useQuery({
        queryKey: ['dishes', id],
        queryFn: () => getRestaurantDishes(id!),
        enabled: !!id,
        refetchInterval: 5000,
    });
}