import { useQuery } from "@tanstack/react-query";
import { clientService } from "../service/clients";

export const useClientOptions = () => {
  const clientsQuery = useQuery({
    queryKey: ["clientOptions"],
    queryFn: clientService.getClientOptions,
  });

  return {
    clientOptions: clientsQuery.data ?? [],
    isLoading: clientsQuery.isLoading,
    isError: clientsQuery.isError
  };
};
