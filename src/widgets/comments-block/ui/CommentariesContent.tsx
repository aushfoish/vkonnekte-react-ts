import { motion } from "framer-motion";
import styles from "./AccountWall.module.scss";
import { useFetchComments } from "@/entities/posts/model/comments/useComment";
import { PostComment } from "@/entities/posts/ui/WallPost/PostComment";
import { useDeleteComm } from "@/entities/posts/model/comments/useDeleteComment";
import { formatDate } from "@/entities/posts/lib/FormatDate";

interface props {
  id: number
}

export const CommentariesContent = (props: props) => {
  const { id } = props;
  const { data = [] } = useFetchComments(id);
  const { mutate: deleteComment } = useDeleteComm()

  if (data.length > 0)
  return (
    <div className={styles.wallContent}>
      {data.map((post) => (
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
          <PostComment
            onDelete={() => deleteComment(post.id)}
            id={post.id}
            content={post.content}
            date={formatDate(post.date)}
            author_id={post.author_id}
            author={post.author}
          />
        </motion.div>
      ))}
    </div>
  );
};