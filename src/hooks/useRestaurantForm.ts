
import { useState } from 'react';

export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
export type AddressField = 'street' | 'city' | 'postalCode' | 'country' | 'latitude' | 'longitude';

export interface RestaurantFormData {
    name: string;
    address: {
        street: string;
        city: string;
        postalCode: string;
        country: string;
        latitude?: number;
        longitude?: number;
    };
    email: string;
    pictureUrl: string[];
    cuisineType: string;
    preparation_time: number;
    openingHours: Record<DayOfWeek, string>;
}

const initialFormState: RestaurantFormData = {
    name: '',
    address: {
        street: '',
        city: '',
        postalCode: '',
        country: '',
        latitude: undefined,
        longitude: undefined
    },
    email: '',
    pictureUrl: ['', ''],
    cuisineType: '',
    preparation_time: 0,
    openingHours: {
        monday: '',
        tuesday: '',
        wednesday: '',
        thursday: '',
        friday: '',
        saturday: '',
        sunday: '',
    },
};

export const useRestaurantForm = () => {
    const [form, setForm] = useState<RestaurantFormData>(initialFormState);
    const [isGettingLocation, setIsGettingLocation] = useState(false);

    const updateForm = (updates: Partial<RestaurantFormData>) => {
        setForm((prev) => ({ ...prev, ...updates }));
    };

    const updateAddress = (field: AddressField, value: string | number) => {
        setForm((prev) => ({
            ...prev,
            address: { ...prev.address, [field]: value },
        }));
    };

    const updateAddressMultiple = (addressUpdates: Partial<RestaurantFormData['address']>) => {
        setForm((prev) => ({
            ...prev,
            address: { ...prev.address, ...addressUpdates },
        }));
    };

    const updatePictureUrl = (index: number, url: string) => {
        const newUrls = [...form.pictureUrl];
        newUrls[index] = url;
        setForm((prev) => ({ ...prev, pictureUrl: newUrls }));
    };

    const updateOpeningHours = (day: DayOfWeek, hours: string) => {
        setForm((prev) => ({
            ...prev,
            openingHours: { ...prev.openingHours, [day]: hours },
        }));
    };

    const getCurrentLocation = (): Promise<{ latitude: number; longitude: number }> => {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Geolocation is not supported by your browser'));
                return;
            }

            setIsGettingLocation(true);

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setIsGettingLocation(false);
                    resolve({
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                    });
                },
                (error) => {
                    setIsGettingLocation(false);
                    reject(error);
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0
                }
            );
        });
    };

    const setLocationFromAddress = async () => {
        try {
            // Use geocoding API to get lat/long from address
            const fullAddress = `${form.address.street}, ${form.address.city}, ${form.address.postalCode}, ${form.address.country}`;

            if (!form.address.street || !form.address.city || !form.address.country) {
                throw new Error('Please fill in street, city, and country first');
            }

            setIsGettingLocation(true);

            // Using Nominatim OpenStreetMap API (free, no API key required)
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(fullAddress)}&limit=1`
            );

            const data = await response.json();

            if (data && data.length > 0) {
                updateAddressMultiple({
                    latitude: parseFloat(data[0].lat),
                    longitude: parseFloat(data[0].lon)
                });
            } else {
                throw new Error('Address not found. Please try again or use current location.');
            }
        } catch (error) {
            console.error('Error getting location from address:', error);
            throw error;
        } finally {
            setIsGettingLocation(false);
        }
    };

    const resetForm = () => {
        setForm(initialFormState);
    };

    return {
        form,
        updateForm,
        updateAddress, // This matches the expected signature: (field, value) => void
        updateAddressMultiple,
        updatePictureUrl,
        updateOpeningHours,
        getCurrentLocation,
        setLocationFromAddress,
        isGettingLocation,
        resetForm,
    };
};