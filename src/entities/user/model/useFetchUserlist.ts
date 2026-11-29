import { useQuery } from "@tanstack/react-query";
import { supabaseFetch } from "@/shared/api";
import {

  type Profiles,
} from "@/shared/api/schemas/userProfileSchema";

export const useFetchUserlist = () => {
  return useQuery<Profiles>({
    queryKey: ["AllUsers"],
    queryFn: async () => {
      const usersRes = await supabaseFetch(
        `/rest/v1/users`,
        {},
      );

      const usersListData = (await usersRes?.json());
      return usersListData

      
    },
    staleTime: 5 * 60 * 1000,
  });
};
