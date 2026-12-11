/** O Natal do site (logo com gorro, aba do menu, botão de presente) some sozinho no dia 25/12 (horário de Brasília). */
export const NATAL_END = new Date("2026-12-25T00:00:00-03:00");
export const showNatal = (now: Date = new Date()) => now < NATAL_END;
