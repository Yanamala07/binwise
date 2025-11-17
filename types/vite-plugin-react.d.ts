declare module "@vitejs/plugin-react" {
  import type { Plugin } from "vite";

  /**
   * Minimal typing for the default export of @vitejs/plugin-react.
   * We keep this intentionally small to silence TS2307 in editors while still
   * providing a reasonable shape (a function returning a Vite Plugin).
   */
  export default function reactPlugin(options?: unknown): Plugin;
}
