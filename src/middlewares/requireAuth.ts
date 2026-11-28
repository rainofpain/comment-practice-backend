import type { NextFunction, Request, Response } from 'express';
import { createJwt } from '../lib/jwt.js';

export function requireAuth() {
	return (req: Request, res: Response, next: NextFunction) => {
		const { accessToken } = req.cookies;
		console.log('cookies:', req.cookies);
		if (!accessToken) {
			res.status(401).json('Ви неавторизовані.');
			return;
		}
		const userId  = createJwt().verifyAccessToken(accessToken);
		res.locals.userId = userId;
		next();
	};
}
