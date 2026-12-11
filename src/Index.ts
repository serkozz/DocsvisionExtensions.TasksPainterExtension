import { Service } from "@docsvision/web/core/services";
import { $RequestManager } from "@docsvision/webclient/System/$RequestManager";
import { extensionManager } from "@docsvision/webclient/System/ExtensionManager";
import { $TasksPainterService, TasksPainterService } from "./TasksPainterService";
import { TasksPainterControl } from "./TasksPainterControl";

// Главная входная точка всего расширения
// Данный файл должен импортировать прямо или косвенно все остальные файлы, 
// чтобы rollup смог собрать их все в один бандл.

// Регистрация расширения позволяет корректно установить все
// обработчики событий, сервисы и прочие сущности web-приложения.
extensionManager.registerExtension({
    name: "TasksPainterExtension",
    version: "2.0",
    controls: [
        { controlTypeName: "TasksPainterControl", constructor: TasksPainterControl }
    ],
    globalServices: [
        Service.fromFactory($TasksPainterService, (services: $RequestManager) => new TasksPainterService(services))
    ],
})