import type { Comment, CommentWithAuthor } from "../domain/comment/entity.js"; 
import type { NewComment } from "../domain/comment/repository.js"; 

export interface CommentService {
    getAllCommentsByPostId(postId: number): Promise<CommentWithAuthor[] | null>;
	addComment(comment: NewComment): Promise<Comment>;
    deleteComment(commentId: number, authorId: number): Promise<Comment | null>;
}
