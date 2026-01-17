// Fix: Provide manual type definitions for environment variables to resolve missing 'vite/client' dependency error
interface ImportMetaEnv {
  readonly VITE_API_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare var process: {
  env: {
    API_KEY: string;
  };
};