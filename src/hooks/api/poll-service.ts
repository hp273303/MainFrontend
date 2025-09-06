import pollApiService from "@/api-service/polls-api-service";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useCreatePoll = () => {
  return useMutation({
    mutationFn: (data: CreatePollPayload) => pollApiService.createPoll(data),
  });
};

export const useCreateVote = () => {
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { option: number } }) =>
      pollApiService.createVote(id, data),
  });
};

export const useGetPollsList = () => {
  return useQuery({
    queryKey: ["get-polls"],
    queryFn: () => pollApiService.getPollsList(),
  });
};

export const usePollResult = (id: string) => {
  return useQuery({
    queryKey: ["poll-result", id],
    queryFn: () => pollApiService.getPollResult(id),
    enabled: !!id,
  });
};

export const usePollById = (id: string) => {
  return useQuery({
    queryKey: ["poll-by-id", id],
    queryFn: () => pollApiService.getCreatedPoll(id),
    enabled: !!id,
  });
};
