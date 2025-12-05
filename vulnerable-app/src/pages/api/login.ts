import { NextApiRequest, NextApiResponse } from 'next';
import { serialize } from 'cookie';

const ADMIN_USERS = [
  { email: 'admin@example.com', password: 'admin123', role: 'admin' },
  { email: 'superadmin@example.com', password: 'super123', role: 'admin' },
];

const handler = (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { email, password } = req.body;

  const user = ADMIN_USERS.find((admin) => admin.email === email && admin.password === password);

  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    maxAge: 15 * 60, // 15 min
    path: '/',
  };

  const userData = {
    email: user.email,
    role: user.role,
  };

  res.setHeader(
    'Set-Cookie',
    serialize('user', JSON.stringify(userData), cookieOptions)
  );

  return res.status(200).json({ 
    message: 'Login successful',
    user: userData
  });
};

export default handler;
