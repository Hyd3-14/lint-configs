// 期待結果: pass
// 置き場の想定: src/shared/effects/useEventListener.ts (許可リスト側)
// 許可リスト側でのみ useEffect を import できる形の見本。
import { useEffect, useEffectEvent } from "react";

export const useEventListener = (
  target: Window,
  type: string,
  handler: (event: Event) => void,
) => {
  const onEvent = useEffectEvent(handler);
  useEffect(() => {
    const listener = (event: Event) => onEvent(event);
    target.addEventListener(type, listener);
    return () => target.removeEventListener(type, listener);
  }, [target, type]);
};
