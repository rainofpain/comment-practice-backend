import express from 'express';
import { requireAuth } from '../../middlewares/requireAuth.js';
import type { PostHandlerTypes } from '../handlers/post.types.js';

export function PostRouter(handlers: PostHandlerTypes) {
	const router = express.Router();

	router.get('/', handlers.getAllPostsHandler);
	router.get('/:id', handlers.getPostByIdHandler);
	router.post('/', requireAuth(), handlers.addPostHandler);
	router.post('/:postId/comments', requireAuth(), handlers.addComment)
	router.get('/:postId/comments', handlers.getAllCommentsByPostId)
	return router;
}
