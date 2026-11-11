export const IFRAME_THEME_ANCHOR_IDS = [
  "puck-active-theme-link",
  "puck-theme-colors-custom",
  "puck-editor-no-breakpoint",
] as const;

export interface IframeStyleHeadElement {
  parentNode: unknown;
}

export interface IframeStyleHead {
  readonly children: ArrayLike<IframeStyleHeadElement>;
  appendChild: (node: any) => any;
}

export interface IframeStyleDocument {
  readonly head: IframeStyleHead | null;
  getElementById: (elementId: string) => IframeStyleHeadElement | null;
}

export interface MutationObserverLike {
  observe(target: any, options?: { childList?: boolean }): void;
  disconnect(): void;
  takeRecords(): any[];
}

/**
 * Ensures the active template stylesheet, custom color override `<style>`,
 * and editor breakpoint reset `<style>` stay ordered at the end of `iframeDoc.head`
 * after any mirrored host stylesheets.
 *
 * Strictly idempotent: performs zero DOM mutations when the anchors are already
 * positioned in order at the tail of `iframeDoc.head`, preventing MutationObserver loops.
 */
export function ensureThemeAnchorsOrder(iframeDoc: IframeStyleDocument | null | undefined): boolean {
  const head = iframeDoc?.head;
  if (!head) return false;

  const presentAnchors: IframeStyleHeadElement[] = [];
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
export function createIframeHeadOrderGuard(
  iframeDoc: IframeStyleDocument,
  createObserver: (callback: () => void) => MutationObserverLike
) {
  let isDisposed = false;
  let isReordering = false;
  let observer: MutationObserverLike | null = null;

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
