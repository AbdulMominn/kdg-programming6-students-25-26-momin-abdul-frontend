
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createRestaurant } from '../services/apiBackend.ts';

interface CreateRestaurantRequest {
    name: string;
    email: string;
    address: {
        street: string;
        city: string;
        postalCode: string;
        country: string;
        latitude?: number;
        longitude?: number;
    };
    pictureUrl: string[];
    cuisineType: string;
    preparation_time: number;
    openingHours: Record<string, string>;
}

export function useCreateRestaurant() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (restaurantData: CreateRestaurantRequest) => createRestaurant(restaurantData),
        onSuccess: (data) => {
            // Invalidate and refetch the restaurant query
            queryClient.invalidateQueries({ queryKey: ['restaurant'] });
            // Also set the data directly in cache for immediate update
            queryClient.setQueryData(['restaurant'], data);
        },
        onError: (error: any) => {
            console.error('Failed to create restaurant:', error);
        },
        onSettled: () => {
            // Always ensure query is in sync
            queryClient.invalidateQueries({ queryKey: ['restaurant']});
        }
    });
}