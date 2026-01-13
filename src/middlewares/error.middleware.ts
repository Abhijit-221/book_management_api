import { Request, Response, NextFunction } from 'express';


export function errorHandler(err: any, _: Request, res: Response, __: NextFunction) {
console.error(err);
res.status(500).json({
    status: 500,
    error:err, 
    message: 'Internal Server Error' });
}