import { FriendItem } from "@/entities/user";
import { useFetchUserlist } from "@/entities/user/model/useFetchUserlist";
import styles from "./FriendsList.module.scss";

export const FriendsList = () => {
  const { data = [] } = useFetchUserlist();

  return (
    <div className={styles.usersContainer}>
      {data.map((friend) => (
        <FriendItem
          key={friend.user_id}
          friendId={friend.user_id}
          name={`${friend.firstname} ${friend.lastname}`}
          src={friend.avatar_mini_50}
        />
      ))}
    </div>
  );
};
