import type { Lang, LocalizedText, ToolFilterGroup } from '../data/benchData.ts';

export type ToolLayoutKind = 'unit-converter' | 'color-converter' | 'format-converter' | 'standard-io' | 'pdf-file' | 'image-file' | 'generic-file';

export type ValidationSuccess<T> = {
  success: true;
  data: T;
};

export type ValidationFailure = {
  success: false;
  error: string;
};

export type ValidationResult<T> = ValidationSuccess<T> | ValidationFailure;

export interface SchemaType<T> {
  kind: 'number' | 'string' | 'boolean' | 'enum' | 'object';
  safeParse: (value: unknown) => ValidationResult<T>;
}

export const tv = {
  number(options?: {
    label?: string;
    min?: number;
    max?: number;
    allowNegative?: boolean;
  }): SchemaType<number> {
    const label = options?.label ?? 'Value';
    return {
      kind: 'number',
      safeParse(value: unknown): ValidationResult<number> {
        const parsed =
          typeof value === 'number'
            ? value
            : typeof value === 'string' && value.trim() !== ''
              ? Number(value.trim())
              : NaN;

        if (!Number.isFinite(parsed)) {
          return {
            success: false,
            error: `Enter a valid numeric ${label.toLowerCase()}.`,
          };
        }
        if (options?.allowNegative === false && parsed < 0) {
          return {
            success: false,
            error: `${label} cannot be negative.`,
          };
        }
        if (options?.min !== undefined && parsed < options.min) {
          return {
            success: false,
            error: `${label} must be at least ${options.min}.`,
          };
        }
        if (options?.max !== undefined && parsed > options.max) {
          return {
            success: false,
            error: `${label} must be at most ${options.max}.`,
          };
        }
        return { success: true, data: parsed };
      },
    };
  },

  string(options?: {
    label?: string;
    minLength?: number;
    maxLength?: number;
    trim?: boolean;
  }): SchemaType<string> {
    const label = options?.label ?? 'Text';
    return {
      kind: 'string',
      safeParse(value: unknown): ValidationResult<string> {
        if (typeof value !== 'string') {
          return { success: false, error: `${label} must be plain text.` };
        }
        const normalized = options?.trim ? value.trim() : value;
        if (options?.minLength !== undefined && normalized.length < options.minLength) {
          return {
            success: false,
            error: `${label} must be at least ${options.minLength} character(s).`,
          };
        }
        if (options?.maxLength !== undefined && normalized.length > options.maxLength) {
          return {
            success: false,
            error: `${label} exceeds the ${options.maxLength.toLocaleString()} character limit.`,
          };
        }
        return { success: true, data: normalized };
      },
    };
  },

  boolean(label = 'Flag'): SchemaType<boolean> {
    return {
      kind: 'boolean',
      safeParse(value: unknown): ValidationResult<boolean> {
        if (typeof value !== 'boolean') {
          return { success: false, error: `${label} must be true or false.` };
        }
        return { success: true, data: value };
      },
    };
  },

  enum<T extends string>(values: readonly T[], label = 'Selection'): SchemaType<T> {
    return {
      kind: 'enum',
      safeParse(value: unknown): ValidationResult<T> {
        if (typeof value !== 'string' || !values.includes(value as T)) {
          return {
            success: false,
            error: `Choose a supported ${label.toLowerCase()}.`,
          };
        }
        return { success: true, data: value as T };
      },
    };
  },

  object<TShape extends Record<string, SchemaType<unknown>>>(shape: TShape): SchemaType<{
    [K in keyof TShape]: TShape[K] extends SchemaType<infer V> ? V : never;
  }> {
    type OutputObj = {
      [K in keyof TShape]: TShape[K] extends SchemaType<infer V> ? V : never;
    };

    return {
      kind: 'object',
      safeParse(value: unknown): ValidationResult<OutputObj> {
        if (!value || typeof value !== 'object' || Array.isArray(value)) {
          return {
            success: false,
            error: 'Provide valid input values to run this tool.',
          };
        }
        const raw = value as Record<string, unknown>;
        const out: Record<string, unknown> = {};
        for (const [key, validator] of Object.entries(shape)) {
          const check = validator.safeParse(raw[key]);
          if (!check.success) {
            return { success: false, error: check.error };
          }
          out[key] = check.data;
        }
        return { success: true, data: out as OutputObj };
      },
    };
  },
};

export interface SchemaFieldDescriptor {
  name: string;
  kind: 'number' | 'unit-select' | 'text' | 'textarea' | 'file';
  label: LocalizedText;
  defaultValue: string | number;
  unitTableId?: string;
}

export interface ToolExecutionMeta {
  durationMs: number;
  inputBytes: number;
  outputBytes: number;
  networkBytes: 0;
}

export type ToolResult<TOutput> =
  | {
      ok: true;
      status: 'Success';
      data: TOutput;
      meta: ToolExecutionMeta;
    }
  | {
      ok: false;
      status: 'Failure';
      error: string;
      meta: ToolExecutionMeta;
    };

export interface EngineToolMetadata {
  title: LocalizedText;
  summary: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  categoryName: LocalizedText;
  keywords: string[];
  formats: string[];
  unitTableId?: string;
  defaultFromUnit?: string;
  defaultToUnit?: string;
}

export interface EngineToolDefinition<TInput = unknown, TOutput = unknown> {
  id: string;
  slug: string;
  categorySlug: string;
  categoryId: string;
  filterGroup: ToolFilterGroup;
  layout: ToolLayoutKind;
  maxInputBytes: number;
  timeoutMs: number;
  metadata: EngineToolMetadata;
  fields: SchemaFieldDescriptor[];
  inputSchema: SchemaType<TInput>;
  outputSchema: SchemaType<TOutput>;
  execute: (input: TInput) => TOutput | Promise<TOutput>;
}
