import { useQuery } from "@tanstack/react-query";
import { getDeliveryEstimate } from "../services/customerApi.ts";

export function useDeliveryEstimate(restaurantId?: string, latitude?: number, longitude?: number) {
  return useQuery({
    queryKey: ['deliveryEstimate', restaurantId, latitude, longitude],
    queryFn: () => getDeliveryEstimate(restaurantId!, latitude!, longitude!),
    enabled: !!restaurantId && latitude !== undefined && longitude !== undefined,
    staleTime: 60000,
  });
}