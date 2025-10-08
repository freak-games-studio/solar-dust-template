// кладем его в проект
// либо можно залить в npm и ставить как пакет
// а после подключать его в `vite-env.d.ts`через `/// <reference types="@rudimbo/engine" />`

declare interface EngineConfig {
  fixedUpdate: number;
}

declare class Engine {
  constructor(config: EngineConfig);

  start(): void;
}
