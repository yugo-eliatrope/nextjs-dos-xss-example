import type { NextApiRequest, NextApiResponse } from 'next';

type Data = {
  msg: string
};

const handler = (
  req: NextApiRequest,
  res: NextApiResponse<Data>
) => {
  console.log('\n----------\nAnother user hacked:', (req.body), '\n----------\n');
  res.status(200).json({ msg: 'you are hacked' });
};

export default handler;
