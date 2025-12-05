import { NextApiRequest, NextApiResponse } from 'next';
import { serialize } from 'cookie';

const handler = (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }
  res.setHeader(
    'Set-Cookie',
    serialize('user', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 0,
      path: '/',
    })
  );
  return res.status(200).json({ message: 'Logged out successfully' });
};

export default handler;
