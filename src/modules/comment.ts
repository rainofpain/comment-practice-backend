import { createCommentRepository } from '../repositories/comment.js';
import { createCommentService } from '../services/comment.js';
import { createCommentHandler } from '../transport/handlers/comment.js';
import { CommentRouter } from '../transport/routers/comment.js';
import { db } from '../prisma/db.js';

export function CommentModules() {
	const repository = createCommentRepository(db);
	const service = createCommentService(repository);
	const handlers = createCommentHandler(service);
	return CommentRouter(handlers);
}

