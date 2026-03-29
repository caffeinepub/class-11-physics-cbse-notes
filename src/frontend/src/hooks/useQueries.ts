import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ChapterProgress } from "../backend";
import { useActor } from "./useActor";

export function useChapterProgress() {
  const { actor, isFetching } = useActor();
  return useQuery<ChapterProgress[]>({
    queryKey: ["chapterProgress"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getChapterProgress();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useToggleChapter() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (chapterName: string) => {
      if (!actor) throw new Error("No actor");
      return actor.toggleChapterStudied(chapterName);
    },
    onMutate: async (chapterName: string) => {
      await queryClient.cancelQueries({ queryKey: ["chapterProgress"] });
      const previous = queryClient.getQueryData<ChapterProgress[]>([
        "chapterProgress",
      ]);
      queryClient.setQueryData<ChapterProgress[]>(["chapterProgress"], (old) =>
        (old ?? []).map((c) =>
          c.chapterName === chapterName ? { ...c, studied: !c.studied } : c,
        ),
      );
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["chapterProgress"], context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["chapterProgress"] });
    },
  });
}

export function useStreak() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint>({
    queryKey: ["streak"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getCurrentStreak();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useDailyGoal() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint>({
    queryKey: ["dailyGoal"],
    queryFn: async () => {
      if (!actor) return BigInt(3);
      return actor.getDailyStudyGoal();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetDailyGoal() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (goal: number) => {
      if (!actor) throw new Error("No actor");
      return actor.setDailyStudyGoal(BigInt(goal));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dailyGoal"] });
    },
  });
}
