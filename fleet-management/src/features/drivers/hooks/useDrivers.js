import { useQuery } from "@tanstack/react-query";
import { driverService } from "../services/drivers";

export const useDrivers = () => {
  const driversQuery = useQuery({
    queryKey: ["drivers"],
    queryFn: driverService.getDrivers,
  });

  const columnsQuery = useQuery({
    queryKey: ["driver-columns"],
    queryFn: driverService.getDriverColumns,
  });

  return {
    drivers: driversQuery.data ?? [],
    columns: columnsQuery.data ?? [],
    isLoading: driversQuery.isLoading || columnsQuery.isLoading,
    isError: driversQuery.isError || columnsQuery.isError,
  };
};
