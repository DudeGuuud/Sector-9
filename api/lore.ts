import type { VercelRequest, VercelResponse } from '@vercel/node';
import mission from '../src/assets/lore/mission_01.json';

export default async function handler(_req: VercelRequest, res: VercelResponse): Promise<void> {
  res.setHeader('Cache-Control', 's-maxage=60');
  res.status(200).json(mission);
}
