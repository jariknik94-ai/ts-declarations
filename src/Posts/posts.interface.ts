/**
 * Интерфейс поста (IPost)
 * Описывает структуру данных, получаемых с API
 */
export interface IPost {
  userId: number; // ID пользователя
  id: number;     // ID поста
  title: string;  // Заголовок поста
  body: string;   // Текст поста
}