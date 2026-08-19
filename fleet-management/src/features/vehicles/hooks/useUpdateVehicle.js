import { useMutation, useQueryClient } from "@tanstack/react-query";
import { vehicleService } from "../services/vehicles";

export const useUpdateVehicle = () => {
  const queryClient = useQueryClient();
  
  const mutation = useMutation({
    mutationFn: ({ id, data }) => vehicleService.updateVehicle(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vehicles"],
      });
    },
  });

  return {
    updateVehicle: mutation.mutate,
    isPending: mutation.isPending,
    isError: mutation.isError,
    apiError: mutation.error,
    isSuccess: mutation.isSuccess,
    data: mutation.data,
  };
};
