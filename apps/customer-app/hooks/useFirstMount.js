import { useRef } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import React from 'react';

/**
 * Hook to track if this is the first time a screen is mounted.
 * Returns true only on the very first mount, false on subsequent mounts/focus.
 * This prevents re-animation when navigating back to a screen.
 */
export const useFirstMount = () => {
  const isFirstMount = useRef(true);
  const hasFocusedBefore = useRef(false);

  useFocusEffect(
    React.useCallback(() => {
      if (hasFocusedBefore.current) {
        // Already focused before, so not first mount
        isFirstMount.current = false;
      } else {
        // First time focusing
        hasFocusedBefore.current = true;
      }
    }, [])
  );

  // Return current value
  return isFirstMount.current;
};

