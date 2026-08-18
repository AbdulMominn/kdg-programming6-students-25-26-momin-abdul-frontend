import {useQuery} from "@tanstack/react-query";
import {getRestaurantDishes} from "../services/apiBackend.ts";
import {useContext} from "react";
import SecurityContext from "../context/SecurityContext.ts";


export function useOwnerRestaurantDishes(id?: string) {
    const { isInitialised, isAuthenticated } =
        useContext(SecurityContext);

    return useQuery({
        queryKey: ['dishes', id],
        queryFn: () => getRestaurantDishes(id!),
        enabled: !!id && isInitialised && isAuthenticated(),
        refetchInterval: 5000,
    });
}