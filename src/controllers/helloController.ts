import { Request, Response } from 'express';

const helloController = (req: Request, res: Response) => {
    res.json({ message: 'Hello, World!' });
};

export default helloController;