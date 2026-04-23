"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Posts_1 = require("./Posts");
const LegacyModule_1 = require("./LegacyModule");
const lodash_1 = __importDefault(require("lodash"));
/**
 * Главная функция приложения
 * Демонстрирует:
 * - работу с declaration file
 * - использование axios
 * - использование lodash
 */
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        // Проверка legacy модуля
        console.log((0, LegacyModule_1.greet)('TypeScript'));
        // Получение данных с API
        const posts = yield (0, Posts_1.getPosts)();
        console.log('Posts:', posts);
        // Обработка данных через lodash
        const firstPostTitle = lodash_1.default.capitalize(posts[0].title);
        console.log('First post title:', firstPostTitle);
    });
}
// Запуск
main();
