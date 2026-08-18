import {useQuery} from "@tanstack/react-query";
import {checkCustomerRestaurantOpenStatus} from "../services/customerApi.ts";
;


export function useCustomerRestaurantOpenStatus(id?: string) {

    return useQuery({
        queryKey: ["restaurant-open-status", id],
        queryFn: () => checkCustomerRestaurantOpenStatus(id!),
        enabled: !!id ,
        refetchInterval: 5000,
    });
}