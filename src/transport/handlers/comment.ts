import type { Request, Response } from 'express';
import type { CommentService } from '../../services/comment.types.ts';
import type { CommentHandler } from './comment.types.js';

 
export function createCommentHandler (service: CommentService): CommentHandler {
    return {
        async deleteComment(req,res){
            try{
               const {id} = req.params
               const authorId = Number(res.locals.userId);
               
               if(!id) {
                res.status(404).json({ error: 'no id'})
               }
                const deletedComment = await service.deleteComment(Number(id), authorId);
                if(!deletedComment){
                    res.status(404).json({error: 'comment not found'})
                }
                
                res.status(204).json({message: 'comment was deleted successfully'})
            }
            catch(error){
                console.log(error)
                res.status(500).json
            } 
        }   
    }
    
}