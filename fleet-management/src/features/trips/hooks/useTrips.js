import { useQuery } from "@tanstack/react-query";
import { tripService } from "../services/trips";

export const useTrips = () => {
  const tripsQuery = useQuery({
    queryKey: ["trips"],
    queryFn: tripService.getTrips,
  });
  return {
    trips: tripsQuery.data ?? [],
    isLoading: tripsQuery.isLoading,
    isError: tripsQuery.isError
  };
};
