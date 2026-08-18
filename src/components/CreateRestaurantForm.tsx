
import React from 'react';
import styles from '../styles/owner-restaurant.module.css';

const CUISINE_OPTIONS = [
    'ITALIAN', 'CHINESE', 'JAPANESE', 'INDIAN', 'MEXICAN', 'FRENCH', 'THAI',
    'MEDITERRANEAN', 'AMERICAN', 'KOREAN', 'VIETNAMESE', 'SPANISH', 'GREEK', 'TURKISH', 'OTHER',
];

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

interface RestaurantFormProps {
    form: RestaurantFormData;
    onNameChange: (name: string) => void;
    onEmailChange: (email: string) => void;
    onAddressChange: (field: AddressField, value: string | number) => void; // Updated this line
    onPictureUrlChange: (index: number, url: string) => void;
    onCuisineTypeChange: (cuisineType: string) => void;
    onPreparationTimeChange: (time: number) => void;
    onOpeningHoursChange: (day: DayOfWeek, hours: string) => void;
    onGetCurrentLocation: () => Promise<void>;
    onGetLocationFromAddress: () => Promise<void>;
    isGettingLocation?: boolean;
    onSubmit: () => void;
    isSubmitting?: boolean;
    error?: string | null;
}

export const RestaurantForm: React.FC<RestaurantFormProps> = ({
                                                                  form,
                                                                  onNameChange,
                                                                  onEmailChange,
                                                                  onAddressChange,
                                                                  onPictureUrlChange,
                                                                  onCuisineTypeChange,
                                                                  onPreparationTimeChange,
                                                                  onOpeningHoursChange,
                                                                  onGetCurrentLocation,
                                                                  onGetLocationFromAddress,
                                                                  isGettingLocation = false,
                                                                  onSubmit,
                                                                  isSubmitting = false,
                                                                  error = null,
                                                              }) => {
    const daysOfWeek: DayOfWeek[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

    const handleGetCurrentLocation = async () => {
        try {
            await onGetCurrentLocation();
        } catch (error: any) {
            alert(`Error getting location: ${error.message}`);
        }
    };

    const handleGetLocationFromAddress = async () => {
        try {
            await onGetLocationFromAddress();
        } catch (error: any) {
            alert(`Error getting location from address: ${error.message}`);
        }
    };

    // Helper function to handle address field changes
    const handleAddressChange = (field: AddressField, e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;

        // Convert to number for latitude/longitude, string for others
        if (field === 'latitude' || field === 'longitude') {
            const numValue = value === '' ? 0 : parseFloat(value);
            onAddressChange(field, isNaN(numValue) ? 0 : numValue);
        } else {
            onAddressChange(field, value);
        }
    };

    return (
        <div className={styles.formContainer}>
            {error && (
                <div className={styles.errorMessage} style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>
                    {error}
                </div>
            )}

            <div className={styles.formGroup}>
                <label className={styles.label}>Restaurant Name *</label>
                <input
                    value={form.name}
                    onChange={(e) => onNameChange(e.target.value)}
                    className={styles.pillInput}
                    placeholder="Enter restaurant name"
                    required
                    disabled={isSubmitting}
                />
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>Email *</label>
                <input
                    type="email"
                    value={form.email}
                    onChange={(e) => onEmailChange(e.target.value)}
                    className={styles.pillInput}
                    placeholder="Enter restaurant email"
                    required
                    disabled={isSubmitting}
                />
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>Street Address *</label>
                <input
                    value={form.address.street}
                    onChange={(e) => handleAddressChange('street', e)}
                    className={styles.pillInput}
                    placeholder="Enter street address"
                    required
                    disabled={isSubmitting}
                />
            </div>

            <div className={styles.flexGroup}>
                <div className={styles.flexItem}>
                    <label className={styles.label}>City *</label>
                    <input
                        value={form.address.city}
                        onChange={(e) => handleAddressChange('city', e)}
                        className={styles.pillInput}
                        placeholder="City"
                        required
                        disabled={isSubmitting}
                    />
                </div>
                <div className={styles.flexItem}>
                    <label className={styles.label}>Postal Code *</label>
                    <input
                        value={form.address.postalCode}
                        onChange={(e) => handleAddressChange('postalCode', e)}
                        className={styles.pillInput}
                        placeholder="Postal code"
                        required
                        disabled={isSubmitting}
                    />
                </div>
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>Country *</label>
                <input
                    value={form.address.country}
                    onChange={(e) => handleAddressChange('country', e)}
                    className={styles.pillInput}
                    placeholder="Country"
                    required
                    disabled={isSubmitting}
                />
            </div>

            {/* Latitude and Longitude Fields */}
            <div className={styles.flexGroup}>
                <div className={styles.flexItem}>
                    <label className={styles.label}>Latitude</label>
                    <input
                        type="number"
                        step="any"
                        value={form.address.latitude || ''}
                        onChange={(e) => handleAddressChange('latitude', e)}
                        className={styles.pillInput}
                        placeholder="Auto-filled"
                        disabled={isSubmitting}
                    />
                </div>
                <div className={styles.flexItem}>
                    <label className={styles.label}>Longitude</label>
                    <input
                        type="number"
                        step="any"
                        value={form.address.longitude || ''}
                        onChange={(e) => handleAddressChange('longitude', e)}
                        className={styles.pillInput}
                        placeholder="Auto-filled"
                        disabled={isSubmitting}
                    />
                </div>
            </div>

            {/* Location Buttons */}
            <div className={styles.buttonGroup} style={{ marginBottom: '1rem' }}>
                <button
                    type="button"
                    onClick={handleGetCurrentLocation}
                    className={styles.pillButton}
                    style={{
                        backgroundColor: '#10b981',
                        marginRight: '0.5rem',
                        padding: '0.5rem 1rem',
                        fontSize: '0.9rem'
                    }}
                    disabled={isGettingLocation || isSubmitting}
                >
                    {isGettingLocation ? 'Getting Location...' : 'Use Current Location'}
                </button>

                <button
                    type="button"
                    onClick={handleGetLocationFromAddress}
                    className={styles.pillButton}
                    style={{
                        backgroundColor: '#3b82f6',
                        padding: '0.5rem 1rem',
                        fontSize: '0.9rem'
                    }}
                    disabled={isGettingLocation || isSubmitting || !form.address.street || !form.address.city || !form.address.country}
                >
                    {isGettingLocation ? 'Looking Up...' : 'Get Location from Address'}
                </button>
            </div>

            {form.pictureUrl.map((url, idx) => (
                <div className={styles.formGroup} key={idx}>
                    <label className={styles.label}>Picture URL {idx + 1}</label>
                    <input
                        value={url}
                        onChange={(e) => onPictureUrlChange(idx, e.target.value)}
                        className={styles.pillInput}
                        placeholder={`Enter image URL ${idx + 1}`}
                        disabled={isSubmitting}
                    />
                </div>
            ))}

            <div className={styles.sideBySide}>
                <div style={{ flex: 1 }}>
                    <label className={styles.label}>Cuisine Type *</label>
                    <select
                        value={form.cuisineType}
                        onChange={(e) => onCuisineTypeChange(e.target.value)}
                        className={styles.pillInput}
                        required
                        disabled={isSubmitting}
                    >
                        <option value="" disabled>Select Cuisine</option>
                        {CUISINE_OPTIONS.map((c) => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>

                <div style={{ width: '150px' }}>
                    <label className={styles.label}>Preparation Time (minutes) *</label>
                    <input
                        type="number"
                        min="0"
                        value={form.preparation_time}
                        onChange={(e) => onPreparationTimeChange(Number(e.target.value))}
                        className={styles.pillInput}
                        required
                        disabled={isSubmitting}
                    />
                </div>
            </div>

            <h4 className={styles.openingHoursTitle}>Opening Hours</h4>
            {daysOfWeek.map((day) => (
                <div className={styles.formGroup} key={day}>
                    <label className={styles.label}>
                        {day.charAt(0).toUpperCase() + day.slice(1)}
                    </label>
                    <input
                        placeholder="09:00-22:00 or Closed"
                        value={form.openingHours[day] || ''}
                        onChange={(e) => onOpeningHoursChange(day, e.target.value)}
                        className={styles.pillInput}
                        disabled={isSubmitting}
                    />
                </div>
            ))}

            <div className={styles.buttonContainer}>
                <button
                    onClick={onSubmit}
                    className={styles.pillButton}
                    disabled={isSubmitting || isGettingLocation}
                    style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}
                >
                    {isSubmitting ? 'Creating...' : 'Create Restaurant'}
                </button>
            </div>
        </div>
    );
};