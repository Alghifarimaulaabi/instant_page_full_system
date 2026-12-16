export const IFRAME_THEME_ANCHOR_IDS = [
  "puck-active-theme-link",
  "puck-theme-colors-custom",
  "puck-editor-no-breakpoint",
] as const;

export interface IframeStyleHeadElement {
  parentNode: unknown;
}

export interface IframeStyleHead<TElement extends IframeStyleHeadElement = IframeStyleHeadElement> {
  readonly children: ArrayLike<TElement>;
  appendChild: (node: TElement) => unknown;
}

export interface IframeStyleDocument<
  TElement extends IframeStyleHeadElement = IframeStyleHeadElement,
  THead extends IframeStyleHead<TElement> = IframeStyleHead<TElement>,
> {
  readonly head: THead | null;
  getElementById: (elementId: string) => TElement | null;
}

export interface MutationObserverLike<TTarget = unknown> {
  observe(target: TTarget, options?: { childList?: boolean }): void;
  disconnect(): void;
  takeRecords(): unknown[];
}

/**
 * Ensures the active template stylesheet, custom color override `<style>`,
 * and editor breakpoint reset `<style>` stay ordered at the end of `iframeDoc.head`
 * after any mirrored host stylesheets.
 *
 * Strictly idempotent: performs zero DOM mutations when the anchors are already
 * positioned in order at the tail of `iframeDoc.head`, preventing MutationObserver loops.
 */
export function ensureThemeAnchorsOrder<
  TElement extends IframeStyleHeadElement,
  THead extends IframeStyleHead<TElement>,
>(iframeDoc: IframeStyleDocument<TElement, THead> | null | undefined): boolean {
  const head = iframeDoc?.head;
  if (!head) return false;

  const presentAnchors: TElement[] = [];
  for (const anchorId of IFRAME_THEME_ANCHOR_IDS) {
    const anchorEl = iframeDoc.getElementById(anchorId);
    if (anchorEl && anchorEl.parentNode === head) {
      presentAnchors.push(anchorEl);
    }
  }

  if (presentAnchors.length === 0) return false;

  const children = head.children;
  const tailStart = children.length - presentAnchors.length;
  if (tailStart >= 0) {
    let alreadyOrdered = true;
    for (let i = 0; i < presentAnchors.length; i += 1) {
      if (children[tailStart + i] !== presentAnchors[i]) {
        alreadyOrdered = false;
        break;
      }
    }
    if (alreadyOrdered) {
      return false;
    }
  }

  for (const anchorEl of presentAnchors) {
    head.appendChild(anchorEl);
  }
  return true;
}

/**
 * Observes `iframeDoc.head` childList changes and safely keeps theme/editor style anchors
 * ordered at the tail without re-entering or triggering an async MutationObserver microtask loop.
 */
export function createIframeHeadOrderGuard<
  TElement extends IframeStyleHeadElement,
  THead extends IframeStyleHead<TElement>,
>(
  iframeDoc: IframeStyleDocument<TElement, THead>,
  createObserver: (callback: () => void) => MutationObserverLike<THead>
) {
  let isDisposed = false;
  let isReordering = false;
  let observer: MutationObserverLike<THead> | null = null;

  const reorderSafely = () => {
    if (isDisposed || isReordering || !iframeDoc.head) return false;
    isReordering = true;
    observer?.disconnect();
    try {
      return ensureThemeAnchorsOrder(iframeDoc);
    } finally {
      observer?.takeRecords();
      if (!isDisposed && iframeDoc.head) {
        observer?.observe(iframeDoc.head, { childList: true });
      }
      isReordering = false;
    }
  };

  if (iframeDoc.head) {
    observer = createObserver(() => {
      reorderSafely();
    });
    observer.observe(iframeDoc.head, { childList: true });
  }

  return {
    reorderSafely,
    dispose: () => {
      isDisposed = true;
      observer?.disconnect();
      observer = null;
    },
  };
}
