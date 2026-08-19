import { useQuery } from "@tanstack/react-query";
import { vehicleService } from "../services/vehicles";

export const useVehicle = (id) => {
  const vehicleQuery = useQuery({
    queryKey: ["vehicle", id],
    queryFn: () => vehicleService.getVehicleById(id),
    enabled:!!id
  });

  
  return {
    vehicle: vehicleQuery.data ?? null,
    isLoading: vehicleQuery.isLoading,
    isError: vehicleQuery.isError
  };
};
