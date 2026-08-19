import { useMutation, useQueryClient } from "@tanstack/react-query";
import { driverService } from "../services/drivers";

export const useUpdateDriver = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ id, data }) => driverService.updateDriver(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["drivers"],
      });
    },
  });

  return {
    updateDriver: mutation.mutate,
    isPending: mutation.isPending,
    isError: mutation.isError,
    apiError: mutation.error,
    isSuccess: mutation.isSuccess,
    data: mutation.data,
  };
};
