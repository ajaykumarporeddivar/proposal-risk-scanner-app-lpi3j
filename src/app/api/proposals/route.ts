import { NextApiRequest, NextApiResponse } from 'next';
import { proposals } from '@/lib/data';

const getProposals = (req: NextApiRequest, res: NextApiResponse) => {
  res.json(proposals);
};

const addProposal = (req: NextApiRequest, res: NextApiResponse) => {
  const newProposal = req.body;
  proposals.push(newProposal);
  res.json(proposals);
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  switch (req.method) {
    case 'GET':
      return getProposals(req, res);
    case 'POST':
      return addProposal(req, res);
    default:
      return res.status(405).json({ error: 'Method not allowed' });
  }
}