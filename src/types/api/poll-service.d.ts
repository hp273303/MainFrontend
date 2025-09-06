interface CreatePollPayload {
  poll: {
    question: string;
  };
  options: string[];
}

interface CreatePollResponse {
  success: boolean;
  message: string;
  data: {
    poll;
  };
}

interface poll {
  id: number;
  question: string;
  createdBy: number;
  createdAt: string;
  options: PollOption[];
}

interface PollOption {
  id: number;
  option: string;
  votes: number;
}

interface getPollResponse {
  success: boolean;
  message: string;
  data: poll;
}

interface voteResponse {
  success: boolean;
  message: string;
  data: {
    error: string;
  };
}

interface pollListResponse {
  success: boolean;
  message: string;
  data: PollList;
}

interface PollList {
  count: number;
  next: string;
  previos: string;
  results: ResultData[];
}

interface ResultData {
  id: number;
  question: string;
  createdBy: number;
  createdAt: string;
  options: OptionsData[];
}

interface OptionsData {
  id: number;
  option: string;
  votes: number;
}

interface PollAnalysisResponse {
  success: boolean;
  message: string;
  data: {
    analysis: {
      poll: string;
      totalVotes: number;
      totalOptions: number;
      mostVotedOption: string;
      leastVoteOption: string;
      voteDistribution: {
        option: string;
        percentage: number;
      }[];
      voteDifference: number;
      uniqueVoters: number;
    };
    results: {
      option: string;
      votes: number;
      percentage: number;
    }[];
  };
}
