import { useQuery } from "@tanstack/react-query";
import { driverService } from "../services/drivers";


export const useDriverOptions = () => {
  const driversQuery = useQuery({
    queryKey: ["driverOptions"],
    queryFn: driverService.getDriverOptions,
  });

  return {
    driverOptions: driversQuery.data ?? [],
    isLoading: driversQuery.isLoading,
    isError: driversQuery.isError
  };
};
