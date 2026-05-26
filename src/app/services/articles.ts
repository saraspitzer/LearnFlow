import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ArticlesService {

  articles = [
    {
      id: 1,
      userId: 1,
      title: 'Angular Basics',
      content: 'Introduction to Angular framework',
      isRead: true
    },
    {
      id: 2,
      userId: 1,
      title: 'Components',
      content: 'Learn about Angular components',
      isRead: false
    },
    {
      id: 3,
      userId: 2,
      title: 'Services',
      content: 'Working with services in Angular',
      isRead: true
    },
    {
      id: 4,
      userId: 2,
      title: 'Routing',
      content: 'Angular router basics',
      isRead: true
    },
    {
      id: 5,
      userId: 3,
      title: 'Directives',
      content: 'Using directives in Angular',
      isRead: false
    }
  ];

  getArticlesByUser(userId: number) {
    return this.articles.filter(article => article.userId === userId);
  }

  toggleReadStatus(articleId: number) {
    const article = this.articles.find(a => a.id === articleId);

    if (article) {
      article.isRead = !article.isRead;
    }
  }
}