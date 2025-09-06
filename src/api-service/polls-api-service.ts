import coreApiService from "@/api-service/core-api-service";

class PollApiService {
  createPoll(payload: CreatePollPayload) {
    return coreApiService.post<CreatePollResponse>(
      "/polls/poll/create/",
      payload,
    );
  }

  getPollsList() {
    return coreApiService.get<pollListResponse>(`polls/poll/create/`);
  }

  getCreatedPoll(id: string) {
    return coreApiService.get<getPollResponse>(`polls/poll/${id}`);
  }

  createVote(id: string, payload: { option: number }) {
    return coreApiService.post<voteResponse>(`polls/poll/${id}/vote/`, payload);
  }

  getPollResult(id: string) {
    return coreApiService.get<PollAnalysisResponse>(
      `polls/poll/${id}/results/`,
    );
  }
}

const pollApiService = new PollApiService();
export default pollApiService;
