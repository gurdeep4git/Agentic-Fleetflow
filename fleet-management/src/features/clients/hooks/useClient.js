import { useQuery } from "@tanstack/react-query";
import { clientService } from "../service/clients";

export const useClient = (id) => {
  const clientQuery = useQuery({
    queryKey: ["client", id],
    queryFn: () => clientService.getClientById(id),
    enabled: !!id,
  });

  return {
    client: clientQuery.data ?? null,
    isLoading: clientQuery.isLoading,
    isError: clientQuery.isError,
  };
};
