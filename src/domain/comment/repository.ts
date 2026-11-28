import type { Comment, CommentWithAuthor } from "./entity";

export interface NewComment {
	content: string;
	postId: number;
	authorId: number; 
} 

export interface CommentRepository{
	getAllCommentsByPostId(postId: number): Promise<CommentWithAuthor[] | null>;
	addComment(comment: NewComment): Promise<Comment>;
    deleteComment(commentId: number, authorId: number): Promise<Comment | null>;
}


