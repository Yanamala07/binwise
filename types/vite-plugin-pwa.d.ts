/**
 * Minimal TypeScript declaration for the virtual module provided by
 * `vite-plugin-pwa` at import 'virtual:pwa-register/react'.
 *
 * This gives a small, safe typing surface for the `useRegisterSW` hook used
 * in the app without pulling in the plugin's internal types.
 */
declare module "virtual:pwa-register/react" {
  type UseRegisterSWOptions = {
    onRegistered?: (registration?: ServiceWorkerRegistration) => void;
    onRegisterError?: (error: unknown) => void;
  };

  type UseRegisterSWReturn = {
    needRefresh: [boolean, (v: boolean) => void];
    updateServiceWorker: (reload?: boolean) => Promise<void>;
  };

  export function useRegisterSW(
    options?: UseRegisterSWOptions
  ): UseRegisterSWReturn;

  export default useRegisterSW;
}
