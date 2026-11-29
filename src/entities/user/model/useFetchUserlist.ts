import { useQuery } from "@tanstack/react-query";
import { supabaseFetch } from "@/shared/api";
import {

  ProfilesSchema,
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

      const usersListData = ProfilesSchema.parse(await usersRes?.json());
      return usersListData

      
    },
    staleTime: 5 * 60 * 1000,
  });
};
