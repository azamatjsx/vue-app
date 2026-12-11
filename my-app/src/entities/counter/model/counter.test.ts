import { createPinia, setActivePinia } from "pinia";
import { beforeEach, describe, expect, it } from "vite-plus/test";

import { useCounterStore } from "./counter";

describe("counter store", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it("starts at zero", () => {
    const store = useCounterStore();
    expect(store.count).toBe(0);
    expect(store.doubleCount).toBe(0);
  });

  it("increments the count and updates doubleCount", () => {
    const store = useCounterStore();
    store.increment();
    store.increment();
    expect(store.count).toBe(2);
    expect(store.doubleCount).toBe(4);
  });
});
