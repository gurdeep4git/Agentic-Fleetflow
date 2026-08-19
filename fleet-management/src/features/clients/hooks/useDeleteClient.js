import { useMutation, useQueryClient } from "@tanstack/react-query";
import { clientService } from "../service/clients";

export const useDeleteClient = () => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: clientService.deleteClient,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] });
    },
  });

  return {
    deleteClient: mutation.mutate,
    isPending: mutation.isPending,
    isError: mutation.isError,
    apiError: mutation.error,
    isSuccess: mutation.isSuccess,
    data: mutation.data,
  };
};
