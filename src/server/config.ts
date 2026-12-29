/** The fit check needs a key on this server, or another server that has one. */
export const fitCheckReady = Boolean(process.env.OPENROUTER_API_KEY || process.env.NEXT_PUBLIC_FIT_API_URL);

/** Visitors only see the fit check when it works. In development it always shows, with a reminder. */
export const showFitCheck = fitCheckReady || process.env.NODE_ENV === 'development';
