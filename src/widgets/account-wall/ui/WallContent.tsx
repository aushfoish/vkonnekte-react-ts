import { AccountWallPost } from "@/entities/posts";
import { motion } from "framer-motion";
import styles from "./AccountWall.module.scss";
import { useFetchPosts } from "@/entities/posts/model/posts/usePosts";
import { useWallWebsocket } from "@/widgets/account-wall/model/useWallWebsocket";
import { SkeletonWall } from "@/shared/ui/SkeletonMainPage/SkeletonWall";
import { WallFetchError } from "@/widgets/account-wall/ui/WallFetchError";
import { useDeletePost } from "@/entities/posts/model/posts/useDeletePost";
import { formatDate } from "@/entities/posts/lib/FormatDate";
import { Button } from "@/shared/ui";
import { CommentsBlock } from "@/widgets/comments-block";

interface WallContentProps {
  wallId: string;
}

export const WallContent = (props: WallContentProps) => {
  const { wallId } = props;
  const { data, isLoading, isError, refetch, hasNextPage, isFetchingNextPage, fetchNextPage } = useFetchPosts(wallId);
  const { mutate: deletePost } = useDeletePost();

  useWallWebsocket(wallId);

  if (isLoading) {
    return <SkeletonWall />;
  }

  if (isError) {
    return <WallFetchError refetch={refetch} />;
  }

  return (
    <div className={styles.wallContent}>
      {data?.pages?.flatMap(page => page).map(post => (
        <motion.div
          layout
          key={post.id}
          initial={{ opacity: 0, y: -40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 120,
            damping: 14,
          }}
        >
          <AccountWallPost
            commentsSlot={<CommentsBlock className={styles.commentSection} id={post.id}/>}
            onDelete={() => deletePost(post.id)}
            id={post.id}
            content={post.content}
            date={post.date ? formatDate(post.date) : "--/--/--"}
            imageContentSrc={post.imageContentSrc}
            author_id={post.author_id}
            wall_id={post.wall_id}
            author={post.author}
          />
        </motion.div>
        
      ))}
      {hasNextPage && <Button className={styles.loadPostsBtn} onClick={fetchNextPage} children="Показать больше постов" isLoading={isFetchingNextPage}/>}
    </div>
  );
};
