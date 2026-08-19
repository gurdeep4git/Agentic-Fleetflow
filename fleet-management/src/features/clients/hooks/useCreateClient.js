import { useMutation, useQueryClient } from "@tanstack/react-query";
import { clientService } from "../service/clients";

export const useCreateClient = () => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: clientService.createClient,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] });
    },
  });

  return {
    createClient: mutation.mutate,
    isPending: mutation.isPending,
    isError: mutation.isError,
    apiError: mutation.error,
    isSuccess: mutation.isSuccess,
    data: mutation.data,
  };
};
