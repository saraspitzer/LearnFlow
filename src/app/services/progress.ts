import { Injectable } from '@angular/core';
import { ArticlesService } from './articles';

@Injectable({
  providedIn: 'root'
})
export class ProgressService {

  constructor(private articlesService: ArticlesService) {}

  isUserEligible(userId: number): boolean {
    const articles = this.articlesService.getArticlesByUser(userId);

    return articles.every(article => article.isRead);
  }
}