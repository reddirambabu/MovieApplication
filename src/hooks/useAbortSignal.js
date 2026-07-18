/**
 * =====================================================
 * ABORT SIGNAL HOOK
 * =====================================================
 * Creates an AbortSignal for cancellable async requests.
 * Automatically aborts pending requests on unmount.
 * =====================================================
 * for example usage, see src/hooks/useTVShowsPage.js
 */

import { useEffect, useState } from 'react';

export const useAbortSignal = () => {
  const [controller] = useState(() => new AbortController());

  useEffect(() => {
    return () => {
      controller.abort();
    };
  }, [controller]);

  return controller.signal;
};

export default useAbortSignal;
