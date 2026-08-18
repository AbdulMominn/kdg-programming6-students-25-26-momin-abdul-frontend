
import { useOwnerRestaurant } from './useOwnerRestaurant';
import { useRestaurantDishes } from './useRestaurantDishes';
import { useCreateRestaurant } from './useCreateRestaurant';

export function useOwnerRestaurantManagement() {
    const restaurantQuery = useOwnerRestaurant();
    const dishesQuery = useRestaurantDishes(restaurantQuery.data?.id);
    const createRestaurantMutation = useCreateRestaurant();

    const isRestaurantNotFound = restaurantQuery.data === null;


    const restaurant = restaurantQuery.data;
    const dishes = dishesQuery.data || [];
    const loading = restaurantQuery.isPending || restaurantQuery.isFetching;
    const error = restaurantQuery.error;


    const createRestaurant = async (restaurantData: any) => {
        const result = await createRestaurantMutation.mutateAsync(restaurantData);
        // The cache is automatically updated by the mutation's onSuccess
        return result;
    };

    const refetchRestaurant = () => {
        restaurantQuery.refetch();
    };

    return {
        restaurant,
        dishes,
        loading,
        error,
        isRestaurantNotFound,
        createRestaurant,
        refetchRestaurant,
        isCreating: createRestaurantMutation.isPending,
        createError: createRestaurantMutation.error,
    };
}