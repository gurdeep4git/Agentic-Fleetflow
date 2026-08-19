import { useQuery } from "@tanstack/react-query";
import { vehicleService } from "../services/vehicles";

export const useVehicleOptions = () => {
  const vehiclesQuery = useQuery({
    queryKey: ["vehicleOptions"],
    queryFn: vehicleService.getVehicleOptions,
  });

  return {
    vehicleOptions: vehiclesQuery.data ?? [],
    isLoading: vehiclesQuery.isLoading,
    isError: vehiclesQuery.isError
  };
};
