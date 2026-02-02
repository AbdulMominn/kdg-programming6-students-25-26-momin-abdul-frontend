import {useQuery} from "@tanstack/react-query";
import {getOwnerRestaurant} from "../services/apiBackend.ts";


export function useOwnerRestaurant(id?: string) {
    return useQuery({
        queryKey: ['restaurant', id],
        queryFn: () => getOwnerRestaurant(),
        enabled: !!id,
        refetchInterval: 5000,
    });
}