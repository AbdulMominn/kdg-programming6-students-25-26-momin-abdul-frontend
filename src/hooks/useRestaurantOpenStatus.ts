import {useQuery} from "@tanstack/react-query";
import {checkRestaurantOpen} from "../services/apiBackend.ts";
import {useContext} from "react";
import SecurityContext from "../context/SecurityContext.ts";


export function useRestaurantOpenStatus(id?: string) {
    const { isInitialised, isAuthenticated } =
        useContext(SecurityContext);

    return useQuery({
        queryKey: ["restaurant-open-status", id],
        queryFn: () => checkRestaurantOpen(id!),
        enabled: !!id && isInitialised && isAuthenticated(),
        refetchInterval: 5000,
    });
}