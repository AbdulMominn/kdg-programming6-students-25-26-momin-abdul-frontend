import { useNavigate } from "react-router-dom";
import {useEffect, useState} from "react";
import styles from "../styles/restaurant-card-customer.module.css";
import DeliveryEstimate from "./DeliveryEstimate";
import { useGeolocation } from "../hooks/useGeolocation";




interface Restaurant {
  id?: string;
  name: string;
  address?: { city?: string, street?:string };
  pictureUrl?: string[] | string;
  cuisineType?: string;
  preparation_time?: number;
  isOpen?: boolean;
  priceRange?: string;
}
const priceConfig = {
  cheap: {
    symbol: "€",
    label: "Budget",
  },
  regular: {
    symbol: "€€",
    label: "Moderate",
  },
  expensive: {
    symbol: "€€€",
    label: "Expensive",
  },
  premium: {
    symbol: "€€€€",
    label: "Premium",
  },
};

export default function RestaurantCard({
                                         restaurant,
                                       }: {
  restaurant: Restaurant;
}) {
  const navigate = useNavigate();
  const { coordinates, getLocation } = useGeolocation();

  // get location
  useEffect(() => {
    getLocation();
  }, []);

  const images: string[] = [];

  if (
      Array.isArray(restaurant.pictureUrl) &&
      restaurant.pictureUrl.length > 0
  ) {
    images.push(...restaurant.pictureUrl);
  } else if (
      restaurant.pictureUrl &&
      typeof restaurant.pictureUrl === "string"
  ) {
    images.push(
        ...restaurant.pictureUrl
            .split(",")
            .map((url) => url.trim())
            .filter(Boolean)
    );
  }

  if (images.length === 0) {
    images.push(
        "https://via.placeholder.com/500x300?text=Restaurant"
    );
  }

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();

    setCurrentIndex((i) =>
        i === 0 ? images.length - 1 : i - 1
    );
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();

    setCurrentIndex((i) =>
        i === images.length - 1 ? 0 : i + 1
    );
  };

  const price = restaurant.priceRange
      ? priceConfig[
          restaurant.priceRange as keyof typeof priceConfig
          ]
      : null;

  return (
      <div
          className={styles.restaurantCard}
          onClick={() =>
              navigate(`/customer/restaurant/${restaurant.id}`)
          }
      >
        {/* IMAGE */}
        <div className={styles.imageContainer}>
          <img
              className={styles.image}
              src={images[currentIndex]}
              alt={restaurant.name}
          />

          <div className={styles.imageOverlay} />

          {/* STATUS */}
          <div
              className={`${styles.status} ${
                  restaurant.isOpen
                      ? styles.statusOpen
                      : styles.statusClosed
              }`}
          >

            {restaurant.isOpen ? "OPEN" : "CLOSED"}
          </div>

          {/* NAME */}
          <h3 className={styles.name}>
            {restaurant.name}
          </h3>

          {/* CAROUSEL */}
          {images.length > 1 && (
              <>
                <button
                    className={`${styles.carouselButton} ${styles.carouselPrevious}`}
                    onClick={prevImage}
                    aria-label="Previous image"
                >
                  ‹
                </button>

                <button
                    className={`${styles.carouselButton} ${styles.carouselNext}`}
                    onClick={nextImage}
                    aria-label="Next image"
                >
                  ›
                </button>

                <div className={styles.dots}>
                  {images.map((_, index) => (
                      <span
                          key={index}
                          className={`${styles.dot} ${
                              index === currentIndex
                                  ? styles.dotActive
                                  : ""
                          }`}
                      />
                  ))}
                </div>
              </>
          )}
        </div>

        {/* CONTENT */}
        <div className={styles.content}>
          {/* CUISINE */}
          {restaurant.cuisineType && (
              <div className={styles.cuisine}>
                        <span className={styles.cuisineIcon}>
                            🍽️
                        </span>

                <span>{restaurant.cuisineType}</span>
              </div>
          )}

          {/* INFO */}
          <div className={styles.info}>
            {price && (
                <div
                    className={`${styles.price} ${
                        styles[
                            `price${restaurant.priceRange
                                ?.charAt(0)
                                .toUpperCase()}${restaurant.priceRange?.slice(
                                1
                            )}`
                            ]
                    }`}
                    title={price.label}
                >
                  {price.symbol}
                </div>
            )}

            {restaurant.preparation_time !==
                undefined && (
                    <div className={styles.prepTime}>
                      <span>⏱</span>

                      <span>
                                {restaurant.preparation_time} min
                            </span>
                    </div>
                )}

            <DeliveryEstimate
                restaurantId={restaurant.id}
                latitude={coordinates?.latitude}
                longitude={coordinates?.longitude}
            />
          </div>

          {/* LOCATION */}
          {restaurant.address?.city && (
              <div className={styles.location}>
                <span>📍</span>
                <span>
                   {restaurant.address.street}, {restaurant.address.city}
                </span>
              </div>
          )}
        </div>
      </div>
  );
}
