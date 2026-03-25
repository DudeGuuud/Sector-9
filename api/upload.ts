import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getSignedUploadURL } from '../lib/r2';
import { authGuard } from '../lib/auth';

export default authGuard(async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { fileName, contentType } = req.body as { fileName?: string; contentType?: string };
  if (!fileName || !contentType) {
    res.status(400).json({ error: 'Missing fileName or contentType' });
    return;
  }

  const signature = await getSignedUploadURL({ fileName, contentType });
  res.status(200).json(signature);
});
