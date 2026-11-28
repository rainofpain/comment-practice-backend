import { createCommentRepository } from '../repositories/comment.js';
import { PostRepositories } from '../repositories/post.js';
import { PostServices } from '../services/post.js';
import { PostHandler } from '../transport/handlers/post.js';
import { PostRouter } from '../transport/routers/post.js';
import { db } from '../prisma/db.js';
import { createCommentService } from '../services/comment.js';

export function PostModules() {
	const postRepository = PostRepositories(db);
	const commentRepository = createCommentRepository(db);
	const commentService = createCommentService(commentRepository)
	const postService = PostServices(postRepository);
	const postHandlers = PostHandler(postService, commentService);
	return PostRouter(postHandlers); 
}


