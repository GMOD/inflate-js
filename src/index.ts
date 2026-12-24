import * as bundle from './wasm/inflate-wasm-inlined.js'

/**
 * Declared here rather than re-exported from the bundle: webpack emits plain
 * JS, so an interface written in `crate/src/wrapper.ts` does not survive into
 * it, and tsc's inference over the generated file cannot recover one. The
 * functions are annotated for the same reason, since their parameters would
 * otherwise be `any`.
 */
export interface BatchResult {
  /** Every block's bytes, concatenated. */
  data: Uint8Array
  /** `blocks + 1` marks; block `i` is `data.subarray(offsets[i], offsets[i + 1])`. */
  offsets: number[]
}

export const inflateRaw: (
  input: Uint8Array,
  outputSize: number,
) => Promise<Uint8Array> = bundle.inflateRaw

export const inflateRawUnknownSize: (input: Uint8Array) => Promise<Uint8Array> =
  bundle.inflateRawUnknownSize

export const inflateRawBatch: (
  inputs: Uint8Array,
  inputOffsets: Uint32Array,
  inputLengths: Uint32Array,
  maxBlockSize: number,
) => Promise<BatchResult> = bundle.inflateRawBatch
