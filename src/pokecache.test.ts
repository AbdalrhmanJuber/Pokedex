import { Cache } from "./pokecache.js";
import { test, expect } from "vitest";

test.concurrent.each([
  {
    key: "https://example.com",
    val: "testdata",
    interval: 500, // 1/2 second
  },
  {
    key: "https://example.com/path",
    val: "moretestdata",
    interval: 1000, // 1 second
  },
])("Test Caching $interval ms", async ({ key, val, interval }) => {
  const cache = new Cache(interval);

  cache.add(key, val);
  const cached = cache.get(key);
  expect(cached).toBe(val);

  await new Promise((resolve) => setTimeout(resolve, interval + 200));
  const reaped = cache.get(key);
  expect(reaped).toBe(undefined);

  cache.stopReapLoop();
});

test("Test cache returns undefined for missing key", () => {
  const cache = new Cache(1000);
  
  const result = cache.get("nonexistent");
  expect(result).toBe(undefined);
  
  cache.stopReapLoop();
});

test("Test cache stores and retrieves multiple entries", () => {
  const cache = new Cache(1000);
  
  cache.add("key1", "value1");
  cache.add("key2", { data: "value2" });
  cache.add("key3", 123);
  
  expect(cache.get("key1")).toBe("value1");
  expect(cache.get("key2")).toEqual({ data: "value2" });
  expect(cache.get("key3")).toBe(123);
  
  cache.stopReapLoop();
});

test("Test cache overwrites existing key", () => {
  const cache = new Cache(1000);
  
  cache.add("key", "original");
  expect(cache.get("key")).toBe("original");
  
  cache.add("key", "updated");
  expect(cache.get("key")).toBe("updated");
  
  cache.stopReapLoop();
});
