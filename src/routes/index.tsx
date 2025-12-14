import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  serverAction_getAllGreetings,
  serverAction_getGreeting,
} from "@/modules/do-stuff/actions/get-greeting";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2Icon } from "lucide-react";

export const Route = createFileRoute("/")({ component: App });

const useGetStuffQuery = () =>
  useQuery({
    queryKey: ["stuff"],
    queryFn: serverAction_getAllGreetings,
  });

const useDoStuffMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: serverAction_getGreeting,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["stuff"],
      });
    },
  });
};

function App() {
  const [inputState, setInputState] = useState("");
  const [result, setResult] = useState("");

  const resultsQuery = useGetStuffQuery();
  const doStuffMutation = useDoStuffMutation();

  const getNameWithGreeting = async () => {
    const gotResult = await doStuffMutation.mutateAsync({
      data: { name: inputState },
    });
    setResult(gotResult);
  };

  return (
    <div className="flex flex-col justify-center items-center w-dvw h-dvh">
      <div className="space-y-6">
        <Input
          placeholder="Enter your name"
          value={inputState}
          onChange={(e) => setInputState(e.target.value)}
        />

        <Button
          disabled={doStuffMutation.isPending}
          onClick={getNameWithGreeting}
        >
          Greet{" "}
          {doStuffMutation.isPending && (
            <Loader2Icon className="animate-spin" />
          )}
        </Button>

        <div>Result: {result}</div>

        <hr />

        {resultsQuery.isLoading && (
          <div>
            <Loader2Icon className="animate-spin" />
          </div>
        )}

        {resultsQuery.isError && (
          <div className="text-destructive border border-destructive p-3 rounded-lg">
            {resultsQuery.error.message}
          </div>
        )}

        {resultsQuery.isSuccess && (
          <div className="flex flex-col gap-4">
            {resultsQuery.data.map((item) => (
              <div
                className="px-3 py-2 border rounded-lg animate-in slide-in-from-bottom fade-in duration-700"
                key={item}
              >
                {item}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
