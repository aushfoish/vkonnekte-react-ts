import type React from "react";
import z from "zod";

export const UserPostSchema = z.object({
  id: z.number(),
  content: z.string(),
  date: z.string(),
  imageContentSrc: z.string(),
  wall_id: z.string(),
  author_id: z.string().nullable(),
  author: z.object({
    avatar_mini_50: z.string().nullable(),
    lastname: z.string().nullable(),
    firstname: z.string().nullable(),
  })
});

export const UserPostsSchema = z.array(UserPostSchema)

export type UserPost = z.infer<typeof UserPostSchema>;

export const PostToEditSchema = UserPostSchema.omit({
  author: true,
})



export const EditedPostsSchema = z.array(PostToEditSchema)

export type SentPost = z.infer<typeof PostToEditSchema>

export interface PostCardProps extends UserPost {
    onDelete?: () => void;
    onEdit?: () => void;
    isLoading?: boolean;
    commentsSlot?: React.ReactNode
    
}

export interface EditCardProps extends Omit<UserPost, 'wall_id' | 'date'> {
    onDelete?: () => void;
    onEdit?: () => void;
    editContentValue: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    editImageValue: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    onEditStateChange?: () => void;
    onSubmitEvent: () => void;

}


export type UserPosts = z.infer<typeof UserPostsSchema>