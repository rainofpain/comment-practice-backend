export interface refreshSession {
	id: number;
	userId: number;
	tokenHash: string;
	expiresAt: Date;
	createdAt: Date;
}
