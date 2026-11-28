export interface Comment {
    id: number;
    content: string;
    postId: number;
    authorId: number;
    createdAt: Date;
}

export interface CommentWithAuthor extends Comment {
    author: { id: number; email: string;} | null;
}
