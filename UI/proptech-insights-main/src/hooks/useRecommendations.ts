import { useState, useCallback } from "react";
import {
  RecommendedProperty,
  mockProperties,
  Property,
} from "@/data/mockProperties";

interface UseRecommendationsReturn {
  recommendations: RecommendedProperty[];
  isLoading: boolean;
  error: string | null;
  selectedProperty: Property | null;
  fetchRecommendations: (houseId: number) => Promise<void>;
  clearRecommendations: () => void;
}

const API_BASE_URL = "http://127.0.0.1:8000";

export const useRecommendations = (): UseRecommendationsReturn => {
  const [recommendations, setRecommendations] = useState<RecommendedProperty[]>(
    [],
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null,
  );

  const fetchRecommendations = useCallback(async (houseId: number) => {
    setIsLoading(true);
    setError(null);
    setSelectedProperty(mockProperties.find((p) => p.id === houseId) || null);

    try {
      const response = await fetch(`${API_BASE_URL}/recommend/${houseId}`);

      if (!response.ok) {
        if (response.status === 500) {
          throw new Error(
            "Internal Server Error (500): The recommendation engine encountered an issue.",
          );
        }
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      const apiRecommendations = data.recommendations;

      // Map API response to our RecommendedProperty format
      // Assuming API returns array of { house_id, similarity_score, ...property_data }
      const mappedRecommendations: RecommendedProperty[] =
        apiRecommendations.map((item: any, index: number) => ({
          id: item.house_id ?? index,
          city: item.city,
          state: item.state,
          price: item.price,
          beds: item.bed, // Chú ý: API trả về "bed", FE đang dùng "beds"
          baths: item.bath, // Chú ý: API trả về "bath", FE đang dùng "baths"
          houseSize: item.house_size,
          similarityScore: item.similarity_score,
        }));

      setRecommendations(mappedRecommendations);
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Failed to connect to the recommendation API.";
      setError(errorMessage);
      setRecommendations([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearRecommendations = useCallback(() => {
    setRecommendations([]);
    setError(null);
    setSelectedProperty(null);
  }, []);

  return {
    recommendations,
    isLoading,
    error,
    selectedProperty,
    fetchRecommendations,
    clearRecommendations,
  };
};
