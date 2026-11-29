/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_STUDENT_NAME?: string;
  readonly VITE_STUDENT_NIM?: string;
  readonly VITE_STUDENT_MAJOR?: string;
  readonly VITE_STUDENT_UNIVERSITY?: string;
  readonly VITE_REACT_APP_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
