// условный файл на сервер, подключается в index.html

class Engine {
  constructor(config) {
    this.config = config
  }

  start() {
    console.log('Engine running...', this.config.fixedUpdate)
  }
}

window.Engine = Engine
