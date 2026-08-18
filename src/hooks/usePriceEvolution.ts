import { useQuery } from "@tanstack/react-query";
import { getRestaurantPriceEvolution } from "../services/apiBackend.ts";

export function usePriceEvolution(restaurantId?: string) {
  return useQuery({
    queryKey: ['priceEvolution', restaurantId],
    queryFn: () => getRestaurantPriceEvolution(restaurantId!),
    enabled: !!restaurantId,
  });
}