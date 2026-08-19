import { useMutation, useQueryClient } from "@tanstack/react-query";
import { vehicleService } from "../services/vehicles";

export const useCreateVehicle = () => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: vehicleService.createVehicle,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vehicles"],
      });
    },
  });

  return {
    createVehicle: mutation.mutate,
    isPending: mutation.isPending,
    isError: mutation.isError,
    apiError: mutation.error,
    isSuccess: mutation.isSuccess,
    data: mutation.data,
  };
};
