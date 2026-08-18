import {useQuery} from "@tanstack/react-query";
import {getOwnerRestaurant} from "../services/apiBackend.ts";
import SecurityContext from "../context/SecurityContext.ts";
import {useContext} from "react";


export function useOwnerRestaurant() {
    const { isInitialised, isAuthenticated } =
        useContext(SecurityContext);

    return useQuery({
        queryKey: ['restaurant'],
        queryFn: () => getOwnerRestaurant(),
        enabled: isInitialised && isAuthenticated(),
    });
}