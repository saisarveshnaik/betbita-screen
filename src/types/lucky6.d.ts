export {};

declare global {
  interface Window {
    lucky6?: {
      getAppVersion?: () => string;
    };
  }
}
