import { useState, useEffect, useCallback } from 'react';

const PROCESS_KEY = 'trust_aml_process_state';

export function useProcessPersistence(address) {
  const [savedState, setSavedState] = useState(null);
  const [isRestored, setIsRestored] = useState(false);

  // Load saved state on mount
  useEffect(() => {
    if (!address) {
      setIsRestored(true);
      return;
    }

    try {
      const saved = localStorage.getItem(PROCESS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Only restore if address matches
        if (parsed.address === address) {
          console.log('[ProcessPersistence] Restored state:', parsed);
          setSavedState(parsed);
        } else {
          console.log('[ProcessPersistence] Address mismatch, clearing old state');
          localStorage.removeItem(PROCESS_KEY);
        }
      }
    } catch (e) {
      console.error('[ProcessPersistence] Failed to load:', e);
    }
    setIsRestored(true);
  }, [address]);

  // Save state
  const saveProcessState = useCallback((state) => {
    if (!address) return;
    
    try {
      const data = {
        address,
        ...state,
        timestamp: Date.now(),
      };
      localStorage.setItem(PROCESS_KEY, JSON.stringify(data));
      console.log('[ProcessPersistence] State saved:', data);
    } catch (e) {
      console.error('[ProcessPersistence] Failed to save:', e);
    }
  }, [address]);

  // Clear saved state
  const clearProcessState = useCallback(() => {
    try {
      localStorage.removeItem(PROCESS_KEY);
      console.log('[ProcessPersistence] State cleared');
    } catch (e) {
      console.error('[ProcessPersistence] Failed to clear:', e);
    }
  }, []);

  // Update specific fields
  const updateStep = useCallback((step, data = {}) => {
    saveProcessState({
      ...savedState,
      currentStep: step,
      ...data,
    });
  }, [saveProcessState, savedState]);

  return {
    savedState,
    isRestored,
    saveProcessState,
    clearProcessState,
    updateStep,
  };
}
