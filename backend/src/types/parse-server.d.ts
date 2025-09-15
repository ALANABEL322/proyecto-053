declare module "parse-server" {
  export class ParseServer {
    constructor(options: any);
    app: any;
    start(): Promise<void>;
  }
}

declare module "parse-dashboard" {
  const ParseDashboard: any;
  export default ParseDashboard;
}

declare module "parse/node" {
  export * from "parse";
  export { default } from "parse";
}
