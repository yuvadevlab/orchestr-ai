/**
 * @file packages/shared-types/src/index.ts
 * @description Main entry point for `@orchestr-ai/shared-types`.
 * Exports shared enums, system constants, and universal type contracts.
 */

import rootPkg from "../../../package.json";

/** Canonical application ID sourced from the repository root package name. */
export const APP_ID = rootPkg.name;

export * from "./enums";
export * from "./error-codes";
export * from "./constants";
export * from "./types";
export * from "./platform";
export * from "./sse";
export * from "./clearance";
export * from "./harness";
