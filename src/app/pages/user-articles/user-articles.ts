import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ArticlesService } from '../../services/articles';
import { ProgressService } from '../../services/progress';

@Component({
  selector: 'app-user-articles',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-articles.html',
  styleUrls: ['./user-articles.css']
})
export class UserArticles implements OnInit {

  articles: any[] = [];

  userId!: number;

  completed = false;

  constructor(
    private route: ActivatedRoute,
    private articlesService: ArticlesService,
    private progressService: ProgressService
  ) { }

  ngOnInit(): void {

    this.userId = Number(
      this.route.snapshot.paramMap.get('userId')
    );

    this.loadArticles();
  }

  loadArticles() {

    this.articles =
      this.articlesService.getArticlesByUser(this.userId);

    this.completed =
      this.progressService.isUserEligible(this.userId);
  }

  toggleArticle(articleId: number) {

    this.articlesService.toggleReadStatus(articleId);

    this.loadArticles();
  }
}