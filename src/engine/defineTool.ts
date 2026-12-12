import type {
  EngineToolDefinition,
  SchemaType,
  ToolExecutionMeta,
  ToolLayoutKind,
  ToolResult,
} from './types.ts';

export const DEFAULT_MAX_INPUT_BYTES = 65_536;
export const DEFAULT_TIMEOUT_MS = 5000;

function measureUtf8Bytes(value: unknown): number {
  try {
    const serialized = typeof value === 'string' ? value : JSON.stringify(value) ?? '';
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(serialized).length;
    }
    return serialized.length;
  } catch {
    return 0;
  }
}

function nowMs(): number {
  if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
    return performance.now();
  }
  return Date.now();
}

function inferLayoutFromSchema(explicitLayout?: ToolLayoutKind, hasUnitTable?: boolean): ToolLayoutKind {
  if (explicitLayout) return explicitLayout;
  return hasUnitTable ? 'unit-converter' : 'standard-io';
}

export interface DefineToolConfig<TInput, TOutput> {
  id: string;
  slug: string;
  categorySlug: string;
  categoryId: string;
  filterGroup: EngineToolDefinition<TInput, TOutput>['filterGroup'];
  layout?: ToolLayoutKind;
  maxInputBytes?: number;
  timeoutMs?: number;
  metadata: EngineToolDefinition<TInput, TOutput>['metadata'];
  fields: EngineToolDefinition<TInput, TOutput>['fields'];
  inputSchema: SchemaType<TInput>;
  outputSchema: SchemaType<TOutput>;
  execute: (input: TInput) => TOutput | Promise<TOutput>;
}

export function defineTool<TInput, TOutput>(
  config: DefineToolConfig<TInput, TOutput>,
): EngineToolDefinition<TInput, TOutput> {
  const maxInputBytes = config.maxInputBytes ?? DEFAULT_MAX_INPUT_BYTES;
  const timeoutMs = config.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const layout = inferLayoutFromSchema(config.layout, Boolean(config.metadata.unitTableId));

  return {
    id: config.id,
    slug: config.slug,
    categorySlug: config.categorySlug,
    categoryId: config.categoryId,
    filterGroup: config.filterGroup,
    layout,
    maxInputBytes,
    timeoutMs,
    metadata: config.metadata,
    fields: config.fields,
    inputSchema: config.inputSchema,
    outputSchema: config.outputSchema,
    execute: config.execute,
  };
}

export async function runEngineTool<TInput, TOutput>(
  tool: EngineToolDefinition<TInput, TOutput>,
  rawInput: unknown,
): Promise<ToolResult<TOutput>> {
  const started = nowMs();
  const inputBytes = measureUtf8Bytes(rawInput);

  const buildMeta = (outputBytes = 0): ToolExecutionMeta => ({
    durationMs: Math.max(0, Number((nowMs() - started).toFixed(3))),
    inputBytes,
    outputBytes,
    networkBytes: 0,
  });

  if (inputBytes > tool.maxInputBytes) {
    return {
      ok: false,
      status: 'Failure',
      error: `Input exceeds the ${Math.round(tool.maxInputBytes / 1024)} KB safe browser limit.`,
      meta: buildMeta(0),
    };
  }

  const parsedInput = tool.inputSchema.safeParse(rawInput);
  if (!parsedInput.success) {
    return {
      ok: false,
      status: 'Failure',
      error: parsedInput.error,
      meta: buildMeta(0),
    };
  }

  let timerHandle: ReturnType<typeof setTimeout> | undefined;

  try {
    const executionPromise = Promise.resolve(tool.execute(parsedInput.data));
    const timeoutPromise = new Promise<never>((_resolve, reject) => {
      timerHandle = setTimeout(() => {
        reject(new Error('Calculation timed out after 5 seconds.'));
      }, tool.timeoutMs);
    });

    const rawOutput = await Promise.race([executionPromise, timeoutPromise]);
    if (timerHandle !== undefined) {
      clearTimeout(timerHandle);
    }

    const parsedOutput = tool.outputSchema.safeParse(rawOutput);
    if (!parsedOutput.success) {
      return {
        ok: false,
        status: 'Failure',
        error: parsedOutput.error,
        meta: buildMeta(0),
      };
    }

    const outputBytes = measureUtf8Bytes(parsedOutput.data);
    return {
      ok: true,
      status: 'Success',
      data: parsedOutput.data,
      meta: buildMeta(outputBytes),
    };
  } catch (err) {
    if (timerHandle !== undefined) {
      clearTimeout(timerHandle);
    }
    const friendlyMessage =
      err instanceof Error && err.message.includes('timed out')
        ? 'Calculation timed out after 5 seconds. Enter a smaller value.'
        : (tool.layout === 'format-converter' || tool.layout === 'standard-io' || tool.layout === 'pdf-file' || tool.layout === 'image-file' || tool.layout === 'generic-file') &&
            err instanceof Error &&
            err.message
          ? err.message
          : 'Unable to calculate this conversion. Check your entry and try again.';
    return {
      ok: false,
      status: 'Failure',
      error: friendlyMessage,
      meta: buildMeta(0),
    };
  }
}
