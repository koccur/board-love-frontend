import { Game } from "../games/game.model";

export interface User {
  id: number;
  username: string;
  email: string;
}

export interface FriendUser{
  id:number;
  username:string;
  isFriend?:boolean;
}

export interface CreateUserDto {
  username: string;
  email: string;
  password: string;
  ownedGames?: Game[];
}