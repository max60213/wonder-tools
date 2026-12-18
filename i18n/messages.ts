import en from "@/messages/en.json";
import zhHant from "@/messages/zh-TW.json";
import type { Locale } from "./routing";

export const messages = { en, "zh-TW": zhHant } as const;
export function getMessages(locale: Locale) { return messages[locale]; }
