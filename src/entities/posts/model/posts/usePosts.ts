import { useInfiniteQuery } from "@tanstack/react-query";
import { supabaseFetch } from "@/shared/api";
import { UserPostsSchema, type UserPosts} from "@/shared/api/schemas/userPostSchema";

// export const useFetchPosts = (userId?: string | null) => {
//   return useQuery<UserPosts>({
//     queryKey: ["posts", userId],
//     queryFn: async () => {
//       const postsRes = await supabaseFetch(`/rest/v1/posts?wall_id=eq.${userId}&order=date.desc&select=*,author:users!author_id(firstname, lastname, avatar_mini_50)`, { // команда для постгрес, которая вытягивает метаданные автора по author_id, в скобочках пишем только то что нужно получить для отображения постов
//       });
//       if (!postsRes?.ok) throw new Error("Не удалось загрузить данные");

//       const postsData = UserPostsSchema.parse(await postsRes.json());
//       return postsData
//     },
//     enabled: !!userId,
//     staleTime: 5 * 60 * 1000,
//   });
// };

export const useFetchPosts = (userId?: string | null) => {
  return useInfiniteQuery<UserPosts>({
    queryKey: ["posts", userId],
    queryFn: async ({pageParam}) => {
      let url = `/rest/v1/posts?wall_id=eq.${userId}&order=date.desc&limit=5&select=*,author:users!author_id(firstname, lastname, avatar_mini_50)`
      if (pageParam) {
        url += `&date=lt.${pageParam}`
      }
      const postsRes = await supabaseFetch(url, { 
      });
      if (!postsRes?.ok) throw new Error("Не удалось загрузить данные");

      const postsData = UserPostsSchema.parse(await postsRes.json());
      return postsData
    },
    initialPageParam: null,
    getNextPageParam: (lastPage) => {
      if (lastPage.length < 5) return undefined
      return lastPage[lastPage.length - 1].date
    },
    staleTime: 5 * 60 * 1000,
  });
};