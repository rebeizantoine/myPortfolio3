/** Whether the AI has a key to work with. */
export const fitCheckReady = Boolean(process.env.OPENROUTER_API_KEY);

/** Visitors only see the fit check when it works. In development it always shows, with a reminder. */
export const showFitCheck = fitCheckReady || process.env.NODE_ENV === 'development';
