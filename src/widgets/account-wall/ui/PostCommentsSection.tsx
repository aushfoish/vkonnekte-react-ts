import { CommentariesContent } from "@/widgets/comments-block/ui/CommentariesContent";

export const PostCommentaries = ({postId}: {postId: number}) => {

  return (
    <>
      <CommentariesContent id={postId}/>
    </>
  );
};
