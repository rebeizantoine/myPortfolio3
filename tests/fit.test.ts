import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { OPTIONS, POST } from '@/app/api/fit/route.server';
import { profile } from '@/content/profile';

const job = 'We need a full-stack developer with React, Node.js and Kubernetes. '.repeat(3);
let visitor = 0;

/** Makes the fake model answer with the given object. */
const modelReplies = (content: unknown, status = 200) =>
  vi.mocked(fetch).mockResolvedValue(
    Response.json({ choices: [{ message: { content: JSON.stringify(content) } }] }, { status }),
  );

const send = (body: unknown, from = `visitor-${visitor++}`) =>
  POST(
    new Request('http://localhost/api/fit/', {
      method: 'POST',
      headers: { 'x-forwarded-for': from },
      body: JSON.stringify(body),
    }),
  );

beforeEach(() => {
  vi.stubEnv('OPENROUTER_API_KEY', 'test-key');
  vi.stubGlobal('fetch', vi.fn());
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('POST /api/fit', () => {
  it('turns source ids into links', async () => {
    modelReplies({ answer: 'He has 1 year and 9 months.', sources: ['jobright', 'nexus', 'jobright'] });
    const response = await send({ kind: 'question', text: 'How many years?' });
    expect(await response.json()).toEqual({
      kind: 'question',
      answer: 'He has 1 year and 9 months.',
      sources: [
        { label: 'Jobright.ai', href: '/#experience' },
        { label: 'Nexus IT Solutions', href: '/#experience' },
      ],
    });
  });

  it('refuses to count a claim that has no source', async () => {
    modelReplies({
      isJobDescription: true,
      role: 'Developer',
      summary: 'Good fit.',
      requirements: [
        { requirement: 'React', status: 'met', evidence: 'Used at Nexus.', source: 'nexus' },
        { requirement: 'Kubernetes', status: 'met', evidence: 'Probably.', source: 'none' },
      ],
    });
    const result = await (await send({ kind: 'match', text: job })).json();
    expect(result.requirements.map((item: { status: string }) => item.status)).toEqual(['met', 'not_shown']);
  });

  it('says when the text is not a job description', async () => {
    modelReplies({ isJobDescription: false, role: '', summary: '', requirements: [] });
    expect((await send({ kind: 'match', text: job })).status).toBe(422);
  });

  it('rejects bad input without calling the model', async () => {
    for (const body of [null, {}, { kind: 'match', text: 'too short' }, { kind: 'question', text: 'x'.repeat(501) }]) {
      expect((await send(body)).status).toBe(400);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it('hides model failures behind one error', async () => {
    modelReplies({ something: 'else' });
    expect((await send({ kind: 'question', text: 'How many years?' })).status).toBe(502);
    modelReplies({}, 402);
    expect((await send({ kind: 'question', text: 'How many years?' })).status).toBe(502);
    vi.mocked(fetch).mockRejectedValue(new Error('offline'));
    expect((await send({ kind: 'question', text: 'How many years?' })).status).toBe(502);
  });

  it('limits each visitor separately', async () => {
    vi.mocked(fetch).mockImplementation(async () =>
      Response.json({ choices: [{ message: { content: JSON.stringify({ answer: 'Yes.', sources: [] }) } }] }),
    );
    const ask = (from: string) => send({ kind: 'question', text: 'Is he open to remote work?' }, from);
    for (let i = 0; i < 10; i++) expect((await ask('busy')).status).toBe(200);
    expect((await ask('busy')).status).toBe(429);
    expect((await ask('someone-else')).status).toBe(200);
  });

  it('is unavailable without a key', async () => {
    vi.stubEnv('OPENROUTER_API_KEY', '');
    expect((await send({ kind: 'question', text: 'How many years?' })).status).toBe(503);
  });
});

describe('calls from the published site', () => {
  const preflight = (origin: string) =>
    OPTIONS(new Request('http://localhost/api/fit/', { method: 'OPTIONS', headers: { origin } }));

  it('allows the site and its www address', () => {
    for (const origin of [profile.siteUrl, profile.siteUrl.replace('://', '://www.')]) {
      expect(preflight(origin).headers.get('access-control-allow-origin')).toBe(origin);
    }
  });

  it('does not allow other websites', () => {
    expect(preflight('https://example.com').headers.get('access-control-allow-origin')).toBeNull();
  });
});
