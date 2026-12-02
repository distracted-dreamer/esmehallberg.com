/**
 * Résumé access for pages: builds the key index once and exposes a resolver.
 * The résumé is the single source of truth for facts; authored content
 * references it by key (see `resume-keys.ts` and `work.ts`).
 */
import { ResumeJSON } from "../variables";
import {
	buildResumeIndex,
	listResumeKeys as listKeys,
	type ResumeData,
	type ResumeEntry,
	resolveRef,
} from "./resume-keys";

const resume = ResumeJSON as unknown as ResumeData;

export const resumeIndex = buildResumeIndex(resume);

export const getResumeItem = (ref: string): ResumeEntry =>
	resolveRef(resumeIndex, ref);

export const listResumeKeys = () => listKeys(resume);

export type { ResumeEntry };
