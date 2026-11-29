import { AddPostForm } from "@/features/create-post/ui/AddPostForm";
import styles from "./AccountWall.module.scss";
// import { useFetchPosts } from "@/entities/posts/model/posts/usePosts";

// interface WallHeaderProps {
//   wallId: string
// }

export const WallHeader = () => {

// const {wallId} = props

// const { data: posts} = useFetchPosts(wallId)

  
  return (
    <div className={styles.wallForm}>
      {/* <Micro_header children={postsHeaderLastSignCheck(length)} /> */}
      <AddPostForm />
    </div>
  );
};
