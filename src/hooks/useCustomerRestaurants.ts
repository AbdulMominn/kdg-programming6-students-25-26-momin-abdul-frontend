import { useQuery } from "@tanstack/react-query";
import { getAllRestaurants } from "../services/customerApi.ts";

export function useAllRestaurants() {
    return useQuery({
        queryKey: ['restaurants'],
        queryFn: getAllRestaurants,
        refetchInterval: 10000,
    });
}