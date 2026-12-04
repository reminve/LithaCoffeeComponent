import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import '../index';
import type {
  LithaCoffeeComponentElement,
  LithaCoffeeOptions,
} from '../core/LithaCoffeeComponent';

export interface LithaCoffeeComponentProps {
  isLoading: boolean;
  progress?: number | null;
  modal?: boolean;
  dismissible?: boolean;
  muted?: boolean;
  label?: string;
  onComplete?: () => void;
}

export interface LithaCoffeeHandle {
  start: (options?: LithaCoffeeOptions) => void;
  stop: () => void;
  toggle: (options?: LithaCoffeeOptions) => void;
  setProgress: (progress: number | null) => void;
  setLabel: (label: string) => void;
  setMuted: (muted: boolean) => void;
  isLoading: () => boolean;
}

export const LithaCoffeeComponent = forwardRef<
  LithaCoffeeHandle,
  LithaCoffeeComponentProps
>(
  (
    {
      isLoading,
      progress = null,
      modal = false,
      dismissible = false,
      muted = false,
      label = 'PRÉPARATION EN COURS',
      onComplete,
    },
    forwardedRef,
  ) => {
    const ref = useRef<LithaCoffeeComponentElement | null>(null);
    const progressRef = useRef<number | null>(progress);
    const labelRef = useRef<string>(label);
    const mutedRef = useRef<boolean>(muted);

    useImperativeHandle(
      forwardedRef,
      () => ({
        start: (options) => ref.current?.start(options),
        stop: () => ref.current?.stop(),
        toggle: (options) => ref.current?.toggle(options),
        setProgress: (value) => ref.current?.setProgress(value),
        setLabel: (value) => ref.current?.setLabel(value),
        setMuted: (value) => ref.current?.setMuted(value),
        isLoading: () => ref.current?.isLoading ?? false,
      }),
      [],
    );

    useEffect(() => {
      progressRef.current = progress;
    }, [progress]);

    useEffect(() => {
      mutedRef.current = muted;
      ref.current?.setMuted(muted);
    }, [muted]);

    useEffect(() => {
      labelRef.current = label;
      const el = ref.current;
      if (!el) return;
      el.setLabel(label);
    }, [label]);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      if (isLoading) {
        el.start({
          modal,
          dismissible,
          muted: mutedRef.current,
          label: labelRef.current,
          progress: progressRef.current,
        });
      } else {
        el.stop();
      }
    }, [dismissible, isLoading, modal]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !isLoading) return;
      el.setProgress(progress ?? null);
    }, [progress, isLoading]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onComplete) return;
      const handler = () => onComplete();
      el.addEventListener('litha:complete', handler);
      return () => el.removeEventListener('litha:complete', handler);
    }, [onComplete]);

    return React.createElement('litha-coffee-component', { ref });
  },
);

LithaCoffeeComponent.displayName = 'LithaCoffeeComponent';
