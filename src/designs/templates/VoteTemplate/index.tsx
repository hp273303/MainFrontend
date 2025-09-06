"use client";
import { useState } from "react";
import { Button } from "@/designs/atoms/button";
import { Card, CardContent } from "@/designs/atoms/card";
import { Checkbox } from "@/designs/atoms/checkbox";
import { Input } from "@/designs/atoms/input";
import { usePollById, useCreateVote } from "@/hooks/api/poll-service";
import { AxiosError } from "axios";
import { toast } from "react-toastify";
import { Skeleton } from "@/designs/atoms/skeleton";

interface IVoteTemplate {
  id: string | string[];
}

const VoteTemplate: React.FC<IVoteTemplate> = ({ id }) => {
  const pollId = Array.isArray(id) ? id[0] : id;

  const { data: pollsData, isPending: isPollDataPending } = usePollById(
    Array.isArray(id) ? id[0] : id,
  );
  const [selectedOptionId, setSelectedOptionId] = useState<number | null>(null);

  const { mutate: createVoteMutation, isPending: isPendingVote } =
    useCreateVote();

  console.log(pollsData?.data?.options);
  console.log(pollsData?.data?.question);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedOptionId && id) {
      toast.error("Please select an voting option");
      return;
    }

    const payloadData = {
      id: pollId,
      data: {
        option: Number(selectedOptionId),
      },
    };

    createVoteMutation(payloadData, {
      onSuccess: (res) => {
        toast.success(res?.message);
      },
      onError: (err: Error) => {
        if (err instanceof AxiosError) {
          console.log("er", err);
          toast.error(err?.response?.data?.message);
        }
      },
    });
  }

  return (
    <div className="p-6 space-y-8 min-h-screen flex flex-col">
      <Card className="w-full mx-auto shadow-lg mt-[100px]">
        <CardContent className="p-6 rounded-b-sm">
          <div className="flex flex-col gap-8">
            <form onSubmit={handleSubmit}>
              {/* Poll question */}
              {isPollDataPending ? (
                <Skeleton className="w-[75%] rounded h-9 bg-neutral-300" />
              ) : (
                <Input
                  placeholder={pollsData?.data?.question}
                  className="w-[75%]"
                  disabled={true}
                />
              )}

              {/* Poll options */}
              <div className="flex flex-col gap-4 mt-4">
                {isPollDataPending
                  ? Array.from({ length: 4 }).map((_, index) => (
                      <Skeleton
                        key={index}
                        className="w-[25%] rounded h-6 bg-neutral-300"
                      />
                    ))
                  : pollsData?.data?.options?.map((item) => (
                      <div className="flex gap-2 items-center" key={item.id}>
                        <Checkbox
                          className="size-4"
                          checked={selectedOptionId === item.id}
                          onCheckedChange={() => setSelectedOptionId(item.id)}
                        />
                        <p className="font-medium text-body text-[#19191A]">
                          {item.option}
                        </p>
                      </div>
                    ))}
              </div>

              {/* Submit button */}
              <div className="w-full flex justify-end mt-8">
                <Button
                  type="submit"
                  disabled={isPendingVote}
                  variant="gradient"
                >
                  {isPendingVote ? "Voting" : "Vote"}
                </Button>
              </div>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VoteTemplate;
