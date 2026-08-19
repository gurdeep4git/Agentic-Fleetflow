import { useQuery } from "@tanstack/react-query";
import { driverService } from "../services/drivers";

export const useDriver = (id) => {
  const driverQuery = useQuery({
    queryKey: ["driver", id],
    queryFn: () => driverService.getDriverById(id),
    enabled: !!id,
  });

  return {
    driver: driverQuery.data ?? null,
    isLoading: driverQuery.isLoading,
    isError: driverQuery.isError,
  };
};
