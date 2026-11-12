'use client';
import { useSyncExternalStore } from 'react';
import { portableAIServerSnapshot, portableAISnapshot, subscribePortableAI } from './portable-local-ai';
export function usePortableAI() {
  return useSyncExternalStore(subscribePortableAI, portableAISnapshot, portableAIServerSnapshot);
}
