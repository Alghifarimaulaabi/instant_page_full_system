import { describe, it, expect, vi } from "vitest";
import {
  IFRAME_THEME_ANCHOR_IDS,
  ensureThemeAnchorsOrder,
  createIframeHeadOrderGuard,
  type IframeStyleDocument,
  type MutationObserverLike,
} from "@/lib/puckeditor/iframe-style-order";

interface MockNode {
  id?: string;
  parentNode: MockHead | null;
}

class MockHead {
  children: MockNode[] = [];
  onMutate?: (node: MockNode) => void;
  appendCalls = 0;

  appendChild<T extends MockNode>(node: T): T {
    this.appendCalls += 1;
    const existingIdx = this.children.indexOf(node);
    if (existingIdx !== -1) {
      this.children.splice(existingIdx, 1);
    }
    node.parentNode = this;
    this.children.push(node);
    this.onMutate?.(node);
    return node;
  }
}

function createMockDoc() {
  const head = new MockHead();
  const nodesById = new Map<string, MockNode>();

  const createAndAppend = (id?: string) => {
    const node: MockNode = { id, parentNode: null };
    if (id) nodesById.set(id, node);
    head.appendChild(node);
    return node;
  };

  const doc: IframeStyleDocument = {
    head,
    getElementById: (id: string) => nodesById.get(id) ?? null,
  };

  return { head, doc, createAndAppend, nodesById };
}

function flushMicrotasks() {
  return new Promise<void>((resolve) => setTimeout(resolve, 0));
}

describe("IFRAME style anchor ordering & anti-loop guard", () => {
  it("performs zero DOM mutations when all theme/editor anchors are already ordered at head tail", () => {
    const { head, doc, createAndAppend } = createMockDoc();
    const hostStyle = createAndAppend("host-tailwind");
    const themeLink = createAndAppend(IFRAME_THEME_ANCHOR_IDS[0]);
    const customColors = createAndAppend(IFRAME_THEME_ANCHOR_IDS[1]);
    const editorReset = createAndAppend(IFRAME_THEME_ANCHOR_IDS[2]);

    head.appendCalls = 0;

    const changed = ensureThemeAnchorsOrder(doc);
    expect(changed).toBe(false);
    expect(head.appendCalls).toBe(0);
    expect(head.children).toEqual([hostStyle, themeLink, customColors, editorReset]);
  });

  it("reorders anchors cleanly after async mirrored host stylesheets and stays idempotent afterwards", () => {
    const { head, doc, createAndAppend } = createMockDoc();
    const hostStyle = createAndAppend("host-tailwind");
    const themeLink = createAndAppend(IFRAME_THEME_ANCHOR_IDS[0]);
    const customColors = createAndAppend(IFRAME_THEME_ANCHOR_IDS[1]);
    const editorReset = createAndAppend(IFRAME_THEME_ANCHOR_IDS[2]);
    // Simulate @puckeditor/core CopyHostStyles appending mirrored stylesheets last
    const mirror1 = createAndAppend("puck-mirror-1");
    const mirror2 = createAndAppend("puck-mirror-2");

    head.appendCalls = 0;

    const firstPass = ensureThemeAnchorsOrder(doc);
    expect(firstPass).toBe(true);
    expect(head.appendCalls).toBe(3);
    expect(head.children).toEqual([
      hostStyle,
      mirror1,
      mirror2,
      themeLink,
      customColors,
      editorReset,
    ]);

    head.appendCalls = 0;
    const secondPass = ensureThemeAnchorsOrder(doc);
    expect(secondPass).toBe(false);
    expect(head.appendCalls).toBe(0);
  });

  it("recovers exact order even when anchors are interleaved or permuted", () => {
    const { head, doc, createAndAppend } = createMockDoc();
    const editorReset = createAndAppend(IFRAME_THEME_ANCHOR_IDS[2]);
    const hostStyle = createAndAppend("host-tailwind");
    const customColors = createAndAppend(IFRAME_THEME_ANCHOR_IDS[1]);
    const themeLink = createAndAppend(IFRAME_THEME_ANCHOR_IDS[0]);
    const mirror1 = createAndAppend("puck-mirror-1");

    expect(ensureThemeAnchorsOrder(doc)).toBe(true);
    expect(head.children).toEqual([
      hostStyle,
      mirror1,
      themeLink,
      customColors,
      editorReset,
    ]);

    head.appendCalls = 0;
    expect(ensureThemeAnchorsOrder(doc)).toBe(false);
    expect(head.appendCalls).toBe(0);
  });

  it("handles missing head or subset of anchors without errors", () => {
    expect(ensureThemeAnchorsOrder(null)).toBe(false);
    expect(ensureThemeAnchorsOrder({ head: null, getElementById: () => null })).toBe(false);

    const { head, doc, createAndAppend } = createMockDoc();
    const host1 = createAndAppend("host-1");
    expect(ensureThemeAnchorsOrder(doc)).toBe(false);

    const customColors = createAndAppend(IFRAME_THEME_ANCHOR_IDS[1]);
    const host2 = createAndAppend("host-2");
    expect(ensureThemeAnchorsOrder(doc)).toBe(true);
    expect(head.children).toEqual([host1, host2, customColors]);
    expect(ensureThemeAnchorsOrder(doc)).toBe(false);
  });

  it("never triggers an infinite MutationObserver microtask loop when observing iframeDoc.head", async () => {
    const { head, doc, createAndAppend } = createMockDoc();

    // Pre-populate anchors sequentially as useIframeInteractions does on mount
    const themeLink = createAndAppend(IFRAME_THEME_ANCHOR_IDS[0]);
    const customColors = createAndAppend(IFRAME_THEME_ANCHOR_IDS[1]);
    const editorReset = createAndAppend(IFRAME_THEME_ANCHOR_IDS[2]);

    let callbackInvocations = 0;

    // Faithfully simulates browser MutationObserver async microtask batching
    class MockAsyncMutationObserver implements MutationObserverLike {
      private observing = false;
      private queued: MockNode[] = [];
      private scheduled = false;

      constructor(private readonly callback: () => void) {
        head.onMutate = (node) => {
          if (!this.observing) return;
          this.queued.push(node);
          if (!this.scheduled) {
            this.scheduled = true;
            queueMicrotask(() => {
              this.scheduled = false;
              if (!this.observing || this.queued.length === 0) return;
              this.queued = [];
              callbackInvocations += 1;
              if (callbackInvocations > 25) {
                throw new Error("Infinite MutationObserver microtask loop detected!");
              }
              this.callback();
            });
          }
        };
      }

      observe() {
        this.observing = true;
      }

      disconnect() {
        this.observing = false;
      }

      takeRecords() {
        const drained = this.queued;
        this.queued = [];
        return drained;
      }
    }

    const guard = createIframeHeadOrderGuard(doc, (cb) => new MockAsyncMutationObserver(cb));

    // Simulate async host stylesheet injection after initial anchors exist
    head.appendCalls = 0;
    const mirror = createAndAppend("puck-mirror-async");

    await flushMicrotasks();

    // Callback should have run at most once for the async mirror append and never re-looped
    expect(callbackInvocations).toBe(1);
    expect(head.children).toEqual([mirror, themeLink, customColors, editorReset]);
    // 1 append for mirror + 3 appends for moving [themeLink, customColors, editorReset]
    expect(head.appendCalls).toBe(4);

    // Further microtasks should produce zero activity
    await flushMicrotasks();
    expect(callbackInvocations).toBe(1);
    expect(head.appendCalls).toBe(4);

    guard.dispose();
    const afterDisposeMirror = createAndAppend("puck-mirror-after-dispose");
    await flushMicrotasks();
    expect(callbackInvocations).toBe(1);
    expect(head.children[head.children.length - 1]).toBe(afterDisposeMirror);
  });

  it("executes reorderSafely safely without MutationObserver loops on spurious manual calls", () => {
    const { doc, createAndAppend } = createMockDoc();
    createAndAppend(IFRAME_THEME_ANCHOR_IDS[0]);
    createAndAppend(IFRAME_THEME_ANCHOR_IDS[1]);
    createAndAppend(IFRAME_THEME_ANCHOR_IDS[2]);

    const disconnectSpy = vi.fn();
    const takeRecordsSpy = vi.fn(() => []);
    const observeSpy = vi.fn();

    const guard = createIframeHeadOrderGuard(doc, () => ({
      observe: observeSpy,
      disconnect: disconnectSpy,
      takeRecords: takeRecordsSpy,
    }));

    expect(observeSpy).toHaveBeenCalledTimes(1);
    expect(guard.reorderSafely()).toBe(false);
    expect(disconnectSpy).toHaveBeenCalledTimes(1);
    expect(takeRecordsSpy).toHaveBeenCalledTimes(1);
    expect(observeSpy).toHaveBeenCalledTimes(2);

    guard.dispose();
    expect(guard.reorderSafely()).toBe(false);
  });
});
