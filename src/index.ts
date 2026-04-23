import { getPosts } from './Posts';
import { greet } from './LegacyModule';
import _ from 'lodash';

/**
 * Главная функция приложения
 * Демонстрирует:
 * - работу с declaration file
 * - использование axios
 * - использование lodash
 */
async function main() {
  // Проверка legacy модуля
  console.log(greet('TypeScript'));

  // Получение данных с API
  const posts = await getPosts();

  console.log('Posts:', posts);

  // Обработка данных через lodash
  const firstPostTitle = _.capitalize(posts[0].title);

  console.log('First post title:', firstPostTitle);
}

// Запуск
main();