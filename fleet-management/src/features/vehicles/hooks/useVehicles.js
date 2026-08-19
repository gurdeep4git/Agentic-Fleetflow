import { useQuery } from "@tanstack/react-query";
import { vehicleService } from "../services/vehicles";

export const useVehicles = () => {
  const vehiclesQuery = useQuery({
    queryKey: ["vehicles"],
    queryFn: vehicleService.getVehicles,
  });

  const columnsQuery = useQuery({
    queryKey: ["vehicle-columns"],
    queryFn: vehicleService.getVehicleColumns,
  });

  return {
    vehicles: vehiclesQuery.data ?? [],
    columns: columnsQuery.data ?? [],
    isLoading: vehiclesQuery.isLoading || columnsQuery.isLoading,
    isError: vehiclesQuery.isError || columnsQuery.isError,
  };
};
