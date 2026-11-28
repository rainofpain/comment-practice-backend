import type { PostgresClient } from '@prisma/orm-postgres/runtime';
import type { CommentRepository } from '../domain/comment/repository';
import type { Contract } from '../prisma/contract';


export function createCommentRepository(db: PostgresClient<Contract>): CommentRepository {
    return{
        async getAllCommentsByPostId(postId){
            const comments = await db.orm.public.Comment.where({postId: postId}).include('author', (author) => author.select('id', 'email')).orderBy((comment) => comment.createdAt.asc()).all();
            return comments;
        },
        async addComment(comment) {
            return await db.orm.public.Comment.create(comment);
        },
        async deleteComment(commentId, authorId){
            const comment = await db.orm.public.Comment.where({ id: commentId, authorId:authorId}).delete();
            return comment;
        }   
    }
}
