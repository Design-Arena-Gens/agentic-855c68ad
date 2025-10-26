import type { NextApiRequest, NextApiResponse } from "next";
import app from "@/lib/server/app";
import { Request, Response } from "express";

const handler = (req: NextApiRequest, res: NextApiResponse) =>
  new Promise<void>((resolve, reject) =>
    app(req as unknown as Request, res as unknown as Response, (err?: unknown) =>
      err ? reject(err) : resolve(),
    ),
  );

export const config = {
  api: {
    bodyParser: false,
    externalResolver: true,
  },
};

export default handler;
