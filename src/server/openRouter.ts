import { z } from 'zod';
import { profile } from '@/content/profile';

const ENDPOINT = 'https://openrouter.ai/api/v1/chat/completions';
const DEFAULT_MODEL = 'google/gemini-3.8-flash';
const TIMEOUT_MS = 45_000;

const completionSchema = z.object({
  choices: z.array(z.object({ message: z.object({ content: z.string() }) })).min(1),
});

const failureSchema = z.object({ error: z.object({ message: z.string() }) });

/** The model couldn't be reached, or its reply couldn't be used. */
export class ModelError extends Error {}

/** Asks the model for JSON in a given shape, and checks that it really has that shape. */
export async function askModel<T>(
  { system, user, schema, name }: { system: string; user: string; schema: z.ZodType<T>; name: string },
  apiKey: string,
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': profile.siteUrl,
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || DEFAULT_MODEL,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user },
        ],
        max_tokens: 6000,
        response_format: {
          type: 'json_schema',
          json_schema: { name, strict: true, schema: z.toJSONSchema(schema) },
        },
        // Only use providers that honour the JSON schema.
        provider: { require_parameters: true },
      }),
    });
  } catch (error) {
    throw new ModelError('OpenRouter could not be reached', { cause: error });
  }

  if (!response.ok) {
    const problem = failureSchema.safeParse(await response.json().catch(() => null));
    const reason = problem.success ? problem.data.error.message : 'no reason given';
    throw new ModelError(`OpenRouter answered with status ${response.status}: ${reason}`);
  }

  try {
    const completion = completionSchema.parse(await response.json());
    return schema.parse(JSON.parse(completion.choices[0].message.content));
  } catch (error) {
    throw new ModelError('The model’s reply was not in the expected shape', { cause: error });
  }
}
