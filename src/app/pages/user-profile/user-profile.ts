import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';

import { UsersService } from '../../services/users';
import { ProgressService } from '../../services/progress';

@Component({
  selector: 'app-user-profile',

  standalone: true,

  imports: [CommonModule, RouterModule],

  templateUrl: './user-profile.html',

  styleUrls: ['./user-profile.css']
})
export class UserProfile implements OnInit {

  user: any;

  isEligible = false;

  constructor(
    private route: ActivatedRoute,
    private usersService: UsersService,
    private progressService: ProgressService
  ) { }

  ngOnInit(): void {

    const userId = Number(
      this.route.snapshot.paramMap.get('userId')
    );

    this.user =
      this.usersService.getUserById(userId);

    this.isEligible =
      this.progressService.isUserEligible(userId);
  }
}