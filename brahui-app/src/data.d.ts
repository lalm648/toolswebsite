declare module "*/data/clips.js" { const clips: Record<string, number>; export default clips; }
declare module "*.ttf" { const font: number; export default font; }
declare module "node:vm" { const vm: { runInNewContext: (code: string, context?: object) => unknown; createContext: (context: object) => object; runInContext: (code: string, context: object) => unknown }; export default vm; }
