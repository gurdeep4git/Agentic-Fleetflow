import { useMutation, useQueryClient } from "@tanstack/react-query";
import { tripService } from "../services/trips";

export const useCreateTrip = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: tripService.createTrip,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["trips"],
      });
    },
  });

  return {
    createTrip: mutation.mutate,
    isPending: mutation.isPending,
    isError: mutation.isError,
    apiError: mutation.error,
    isSuccess: mutation.isSuccess,
    data: mutation.data,
  };
};