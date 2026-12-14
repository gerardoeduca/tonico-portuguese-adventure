import { z } from "zod";
export const INTRO_WEEKS = 4;
export const LIVE_HOURS_PER_WEEK = 2;
export const introWeekSchema = z.number().int().min(1).max(INTRO_WEEKS);
