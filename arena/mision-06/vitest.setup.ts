import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

afterEach(() => {
  cleanup(); // desmonta lo que haya pintado render()
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
