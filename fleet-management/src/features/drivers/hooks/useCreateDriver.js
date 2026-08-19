import { useMutation, useQueryClient } from "@tanstack/react-query";
import { driverService } from "../services/drivers";

export const useCreateDriver = () => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: driverService.createDriver,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["drivers"],
      });
    },
  });

  return {
    createDriver: mutation.mutate,
    isPending: mutation.isPending,
    isError: mutation.isError,
    apiError: mutation.error,
    isSuccess: mutation.isSuccess,
    data: mutation.data,
  };
};
