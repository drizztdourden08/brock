/* @layer core @kind types */
import type { Reconnector } from '../../reconnect/reconnector.type';

type RetryCtx = { attempts: number; maxReconnects: number; reconnector: Reconnector };

export type { RetryCtx };
