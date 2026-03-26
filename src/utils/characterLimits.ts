// Platform character limits
export const PLATFORM_LIMITS = {
  twitter: {
    name: 'Twitter/X',
    maxChars: 280,
    warning: 250,
    description: 'Standard tweet limit'
  },
  instagram: {
    name: 'Instagram',
    maxChars: 2200,
    warning: 2000,
    description: 'Caption limit'
  },
  pinterest: {
    name: 'Pinterest',
    maxChars: 500,
    warning: 450,
    description: 'Pin description limit'
  },
  youtube: {
    name: 'YouTube',
    maxChars: 5000,
    warning: 4500,
    description: 'Video description limit'
  },
  tiktok: {
    name: 'TikTok',
    maxChars: 2200,
    warning: 2000,
    description: 'Caption limit'
  },
  linkedin: {
    name: 'LinkedIn',
    maxChars: 3000,
    warning: 2700,
    description: 'Post limit'
  },
  facebook: {
    name: 'Facebook',
    maxChars: 63206,
    warning: 60000,
    description: 'Post limit'
  }
};

export type PlatformKey = keyof typeof PLATFORM_LIMITS;

export const getCharacterStatus = (text: string, platform: PlatformKey) => {
  const limit = PLATFORM_LIMITS[platform];
  const count = text.length;
  const remaining = limit.maxChars - count;
  
  let status: 'ok' | 'warning' | 'error' = 'ok';
  if (count >= limit.maxChars) status = 'error';
  else if (count >= limit.warning) status = 'warning';
  
  return {
    count,
    remaining,
    max: limit.maxChars,
    percentage: Math.min((count / limit.maxChars) * 100, 100),
    status
  };
};
