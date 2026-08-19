import { useQuery } from "@tanstack/react-query";
import { clientService } from "../service/clients";

export const useClients = () => {
  const clientsQuery = useQuery({
    queryKey: ["clients"],
    queryFn: clientService.getClients,
  });

  const columnsQuery = useQuery({
    queryKey: ["client-columns"],
    queryFn: clientService.getClientColumns,
  });

  return {
    clients: clientsQuery.data ?? [],
    columns: columnsQuery.data ?? [],
    isLoading: clientsQuery.isLoading || columnsQuery.isLoading,
    isError: clientsQuery.isError || columnsQuery.isError,
  };
};
