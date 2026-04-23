import axios from 'axios';
import { IPost } from './posts.interface';

/**
 * Сервис для получения постов
 * Использует axios и строго типизированный ответ
 */
export async function getPosts(): Promise<IPost[]> {
  const response = await axios.get<IPost[]>(
    'https://jsonplaceholder.typicode.com/posts'
  );

  return response.data;
}