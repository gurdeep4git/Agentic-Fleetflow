import { useMutation, useQueryClient } from "@tanstack/react-query";
import { clientService } from "../service/clients";

export const useUpdateClient = () => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({ id, data }) => clientService.updateClient(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] });
    },
  });

  return {
    updateClient: mutation.mutate,
    isPending: mutation.isPending,
    isError: mutation.isError,
    apiError: mutation.error,
    isSuccess: mutation.isSuccess,
    data: mutation.data,
  };
};
