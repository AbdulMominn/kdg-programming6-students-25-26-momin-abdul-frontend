import {useQuery} from "@tanstack/react-query";
import {getRestaurantById} from "../services/customerApi.ts";


export function useRestaurant(id?: string) {
    return useQuery({
        queryKey: ['restaurant', id],
        queryFn: () => getRestaurantById(id!),
        enabled: !!id,
        refetchInterval: 5000,
    });
}