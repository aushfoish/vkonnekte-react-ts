import { AccountWallPost } from "@/entities/posts";
import { formatDate } from "@/entities/posts/lib/FormatDate";
import { useDeletePost } from "@/entities/posts/model/posts/useDeletePost";
import { useFetchFeed } from "@/entities/posts/model/posts/useFeedPosts";
import { Button } from "@/shared/ui";
import styles from './FeedContainer.module.scss'
import { CommentsBlock } from "@/widgets/comments-block";

export const FeedContent = () => {
    const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useFetchFeed();
  const {mutate: deletePost} = useDeletePost()
  return (
    <>
      {data?.pages?.flatMap(page => page).map(post => (
        
          <AccountWallPost
            commentsSlot={<CommentsBlock className={styles.commentSection} id={post.id}/>}
            key={post.id}
            onDelete={() => deletePost(post.id)}
            id={post.id}
            content={post.content}
            date={post.date ? formatDate(post.date) : "--/--/--"}
            imageContentSrc={post.imageContentSrc}
            author_id={post.author_id}
            wall_id={post.wall_id}
            author={post.author}
          />
        
      ))}
      {hasNextPage && <Button className={styles.loadPostsBtn} children="загрузить ещё посты" onClick={fetchNextPage} isLoading={isFetchingNextPage}/>}
    </>
  );
}