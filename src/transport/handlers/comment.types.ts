import type { Request, Response } from 'express';

export interface CommentHandler {
    deleteComment:(req:Request, res:Response) => Promise<void>;
}

