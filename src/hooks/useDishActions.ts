import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
    publishDish,
    unpublishDish,
    markDishOutOfStock,
    markDishBackInStock, editDish
} from "../services/apiBackend";

export function useDishActions(restaurantId: string | undefined) {
    const queryClient = useQueryClient();

    // Helper to refetch dishes after mutation
    const refetchDishes = () => {
        if (restaurantId) {
            queryClient.invalidateQueries({ queryKey: ['dishes', restaurantId] });
        }
    };

    const edit = useMutation({
        mutationFn: ({ dishId, updatedData }: { dishId: string, updatedData: any }) =>
            editDish(restaurantId!, dishId, updatedData),
        onSuccess: refetchDishes,
    });

    const publish = useMutation({
        mutationFn: (dishId: string) => publishDish(restaurantId!, dishId),
        onSuccess: refetchDishes,
    });

    const unpublish = useMutation({
        mutationFn: (dishId: string) => unpublishDish(restaurantId!, dishId),
        onSuccess: refetchDishes,
    });

    const markOutOfStock = useMutation({
        mutationFn: (dishId: string) => markDishOutOfStock(restaurantId!, dishId),
        onSuccess: refetchDishes,
    });

    const markBackInStock = useMutation({
        mutationFn: (dishId: string) => markDishBackInStock(restaurantId!, dishId),
        onSuccess: refetchDishes,
    });

    return {
        edit,
        publish,
        unpublish,
        markOutOfStock,
        markBackInStock,
    };
}
