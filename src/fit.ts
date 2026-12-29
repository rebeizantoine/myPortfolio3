import { z } from 'zod';

/** What the browser and the server send each other for the fit check. */

export const LIMITS = {
  match: { min: 80, max: 12_000 },
  question: { min: 3, max: 500 },
} as const;

export const fitRequestSchema = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('match'),
    text: z.string().trim().min(LIMITS.match.min).max(LIMITS.match.max),
  }),
  z.object({
    kind: z.literal('question'),
    text: z.string().trim().min(LIMITS.question.min).max(LIMITS.question.max),
  }),
]);

export type FitRequest = z.infer<typeof fitRequestSchema>;
export type FitKind = FitRequest['kind'];

export type RequirementStatus = 'met' | 'partly' | 'not_shown';

export interface SourceLink {
  label: string;
  href: string;
}

export interface MatchResult {
  kind: 'match';
  role: string;
  summary: string;
  requirements: {
    requirement: string;
    status: RequirementStatus;
    evidence: string;
    source: SourceLink | null;
  }[];
}

export interface AnswerResult {
  kind: 'question';
  answer: string;
  sources: SourceLink[];
}

export type FitResult = MatchResult | AnswerResult;

export type FitError = 'invalid' | 'not_a_job' | 'too_many' | 'unavailable';
