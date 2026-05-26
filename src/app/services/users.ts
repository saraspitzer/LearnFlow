import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  users = [
    {
      id: 1,
      name: 'Daniel Cohen',
      email: 'daniel@gmail.com'
    },
    {
      id: 2,
      name: 'Noa Levi',
      email: 'noa@gmail.com'
    },
    {
      id: 3,
      name: 'Yossi David',
      email: 'yossi@gmail.com'
    }
  ];
  getUsers() {
    return this.users;
  }

  getUserById(id: number) {
    return this.users.find(user => user.id === id);
  }
}