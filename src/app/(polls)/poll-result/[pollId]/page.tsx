import VoteTemplate from "@/designs/templates/VoteTemplate";
// import { useParams } from "next/navigation"
import React from "react";

type PollResultProps = {
  params: Promise<{
    pollId: string;
  }>;
};

const PollResult: React.FC<PollResultProps> = async ({ params }) => {
  // const params = useParams()

  const { pollId } = await params;

  return <VoteTemplate id={pollId} />;
};

export default PollResult;
