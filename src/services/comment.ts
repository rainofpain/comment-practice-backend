import type { CommentRepository } from "../domain/comment/repository";
import type {CommentService} from "./comment.types"

export function createCommentService(
	commentRepository: CommentRepository,
): CommentService {
	return {
		async getAllCommentsByPostId(postId){
            return await commentRepository.getAllCommentsByPostId(postId);
        },
        async addComment(comment) {  
			const { content, postId, authorId } = comment

			return await commentRepository.addComment({
				content: content,
				postId: postId,
				authorId: authorId
			});
        },
        async deleteComment(commentId, authorId){
            return await commentRepository.deleteComment(commentId, authorId);
        }
	};
}
