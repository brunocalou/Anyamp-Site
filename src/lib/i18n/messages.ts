import { en, type Messages } from './en.ts';
import { es } from './es.ts';
import { ptBR } from './pt-BR.ts';
import { zh } from './zh.ts';

// Read on the server only (+page.server.ts): a page carries just its own language.
export const MESSAGES: Record<string, Messages> = { en, 'pt-BR': ptBR, es, 'zh-Hans': zh };
