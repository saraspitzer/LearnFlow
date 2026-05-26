import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { UsersService } from '../../services/users';

@Component({
  selector: 'app-users-list',

  standalone: true,

  imports: [CommonModule, RouterModule],

  templateUrl: './users-list.html',

  styleUrls: ['./users-list.css']
})
export class UsersList {

  users: any[] = [];

  constructor(private usersService: UsersService) {

    this.users = this.usersService.getUsers();

  }
}