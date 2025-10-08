export interface EngineConfig {
  fixedUpdate: number;
}

export class Engine {
  constructor(config: EngineConfig);

  start(): void;
}
