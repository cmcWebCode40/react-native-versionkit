import { useMemo } from 'react';
import {
  getVersion,
  formatVersion,
  parseVersion,
} from '../utils/getVersion';
import type { UseAppVersionReturn } from '../types';

/**
 * useAppVersion
 *
 * A hook that returns the current app version in multiple formats.
 * Memoized — safe to call anywhere in your component tree.
 *
 * @example
 * const { formatted, major, minor, patch } = useAppVersion();
 * // formatted → "v1.2.3"
 * // major → 1, minor → 2, patch → 3
 *
 * @example — Manual version (zero dependencies)
 * const { formatted } = useAppVersion("2.0.1");
 * // formatted → "v2.0.1"
 */
export function useAppVersion(manualVersion?: string): UseAppVersionReturn {
  return useMemo(() => {
    const raw = manualVersion ?? getVersion();
    const { major, minor, patch } = parseVersion(raw);
    return {
      version: raw,
      formatted:  (raw),
      major,
      minor,
      patch,
    };
  }, [manualVersion]);
}
