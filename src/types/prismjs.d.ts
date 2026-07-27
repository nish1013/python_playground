// @types/prismjs only declares the package's main entry.

declare module "prismjs/components/prism-core" {
  import type Prism from "prismjs";
  const core: typeof Prism;
  export default core;
}

declare module "prismjs/components/prism-clike";
declare module "prismjs/components/prism-javascript";
declare module "prismjs/components/prism-typescript";
declare module "prismjs/components/prism-python";
