import express from 'express'
import type { CommentHandler } from '../handlers/comment.types'
import { requireAuth } from '../../middlewares/requireAuth'

export function CommentRouter(handler: CommentHandler) {
    const router = express.Router()
    router.delete('/:id', requireAuth(), handler.deleteComment)

    return router
}