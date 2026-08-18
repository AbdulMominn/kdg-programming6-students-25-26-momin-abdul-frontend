import { useEffect, useState } from "react";
import styles from '../styles/owner-restaurant.module.css';


import Navbar from "../components/Navbar";
import {RestaurantForm} from "../components/CreateRestaurantForm.tsx";
import {type DayOfWeek, useRestaurantForm} from "../hooks/useRestaurantForm.ts";
import {useOwnerRestaurantManagement} from "../hooks/useOwnerRestaurantManagement.ts";
import {useNavigate} from "react-router-dom";



export default function OwnerRestaurant() {
    const navigate = useNavigate();
    const {
        restaurant,
        loading,
        error,
        createRestaurant,
        isCreating,
        createError,
        refetchRestaurant,
    } = useOwnerRestaurantManagement();

    const {
        form,
        updateForm,
        updateAddress,
        updatePictureUrl,
        updateOpeningHours,
        getCurrentLocation,
        setLocationFromAddress,
        isGettingLocation,
        resetForm,
    } = useRestaurantForm();

    const [validationError, setValidationError] = useState<string | null>(null);
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);

    // When restaurant is created successfully, show success message briefly
    useEffect(() => {
        if (restaurant && showSuccessMessage) {
            const timer = setTimeout(() => {
                setShowSuccessMessage(false);
            }, 3000); // Hide after 3 seconds
            return () => clearTimeout(timer);
        }
    }, [restaurant, showSuccessMessage]);

    const handleGetCurrentLocation = async () => {
        try {
            const location = await getCurrentLocation();
            updateAddress('latitude', location.latitude);
            updateAddress('longitude', location.longitude);
            alert(`Location set: ${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}`);
        } catch (error: any) {
            alert(`Error: ${error.message}`);
        }
    };

    const handleGetLocationFromAddress = async () => {
        try {
            await setLocationFromAddress();
            alert(`Location set from address: ${form.address.latitude?.toFixed(6)}, ${form.address.longitude?.toFixed(6)}`);
        } catch (error: any) {
            alert(`Error: ${error.message}`);
        }
    };

    const handleSubmit = async () => {
        // Clear previous validation error
        setValidationError(null);

        // Validate required fields
        if (!form.name.trim()) {
            setValidationError('Restaurant name is required');
            return;
        }
        if (!form.email.trim()) {
            setValidationError('Email is required');
            return;
        }
        if (!form.address.street.trim()) {
            setValidationError('Street address is required');
            return;
        }
        if (!form.address.city.trim()) {
            setValidationError('City is required');
            return;
        }
        if (!form.address.postalCode.trim()) {
            setValidationError('Postal code is required');
            return;
        }
        if (!form.address.country.trim()) {
            setValidationError('Country is required');
            return;
        }
        if (!form.cuisineType.trim()) {
            setValidationError('Cuisine type is required');
            return;
        }

        // Check if latitude and longitude are set
        if (form.address.latitude === undefined || form.address.longitude === undefined) {
            const confirmProceed = window.confirm(
                'Latitude and longitude are not set. Without these coordinates, customers may not be able to find your restaurant easily. Would you like to set them now?'
            );
            if (confirmProceed) {
                return; // Don't submit, let user set location
            }
        }

        try {
            // Ensure postalCode is a number (backend expects int)
            const postalCode = parseInt(form.address.postalCode);
            if (isNaN(postalCode)) {
                setValidationError('Postal code must be a valid number');
                return;
            }

            // Log the data for debugging
            console.log('Creating restaurant with:', form);

            // Ensure preparation_time is a number and address includes lat/long
            const restaurantData = {
                ...form,
                preparation_time: Number(form.preparation_time) || 0,
                address: {
                    street: form.address.street,
                    city: form.address.city,
                    postalCode: postalCode, // Convert to number
                    country: form.address.country,
                    latitude: form.address.latitude || 0,
                    longitude: form.address.longitude || 0,
                }
            };

            console.log('Sending restaurant data:', restaurantData);

            await createRestaurant(restaurantData);
            setShowSuccessMessage(true);
            resetForm();
            refetchRestaurant();

        } catch (err: any) {
            console.error('Failed to create restaurant:', err);
            if (err.response?.data?.message) {
                setValidationError(err.response.data.message);
            } else if (err.message?.includes('already exists')) {
                setValidationError('You already have a restaurant. Only one restaurant per owner is allowed.');
                // If restaurant already exists, refetch to show it
                refetchRestaurant();
            } else {
                setValidationError('Failed to create restaurant. Please try again.');
            }
        }
    };


    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error...</p>;

    // Restaurant creation form
    if (!restaurant)
        return (
            <div className={styles.container}>
                <h1>Create Your Restaurant</h1>
                <p>Fill in the details below to start</p>
                <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>
                    Note: Latitude and longitude are required for customer location services
                </p>

                <RestaurantForm
                    form={form}
                    onNameChange={(name) => updateForm({ name })}
                    onEmailChange={(email) => updateForm({ email })}
                    onAddressChange={updateAddress}
                    onPictureUrlChange={updatePictureUrl}
                    onCuisineTypeChange={(cuisineType) => updateForm({ cuisineType })}
                    onPreparationTimeChange={(preparation_time) => updateForm({ preparation_time })}
                    onOpeningHoursChange={(day: DayOfWeek, hours: string) => updateOpeningHours(day, hours)}
                    onGetCurrentLocation={handleGetCurrentLocation}
                    onGetLocationFromAddress={handleGetLocationFromAddress}
                    isGettingLocation={isGettingLocation}
                    onSubmit={handleSubmit}
                    isSubmitting={isCreating}
                    error={validationError || createError?.message}
                />
            </div>
        );

    //Restaurant display
    return (
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <Navbar />
            <h1 style={{ marginBottom: "2rem", color: "white" }}>Your Restaurant</h1>

            <div
                style={{
                    display: "inline-block",
                    backgroundColor: "black",
                    borderRadius: "15px",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                    width: "400px",
                    padding: "1.5rem",
                    cursor: "pointer",
                    transition: "transform 0.2s ease"
                }}
                onClick={() => navigate(`/owner/restaurant/${restaurant.id}`)}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
            >
                <img
                    src={
                        restaurant.pictureUrl && restaurant.pictureUrl.length > 0
                            ? restaurant.pictureUrl[1]
                            : "https://www.pngkey.com/png/detail/360-3608307_placeholder-hotel-house.png"
                    }
                    alt={restaurant.name}
                    style={{ width: "100%", borderRadius: "10px", marginBottom: "1rem" ,height:"500px"}}
                />
                <h2>{restaurant.name}</h2>
                <p>{restaurant.email}</p>
                <p>{restaurant.address.city}, {restaurant.address.country}</p>
                <p>Cuisine: {restaurant.cuisineType}</p>
            </div>
        </div>
    );

}
