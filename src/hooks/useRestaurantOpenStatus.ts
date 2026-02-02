import {useQuery} from "@tanstack/react-query";
import {checkRestaurantOpen} from "../services/customerApi.ts";


export function useRestaurantOpenStatus(id?: string) {
    return useQuery({
        queryKey: ["restaurant-open-status", id],
        queryFn: () => checkRestaurantOpen(id!),
        enabled: !!id,
        refetchInterval: 5000,
    });
}