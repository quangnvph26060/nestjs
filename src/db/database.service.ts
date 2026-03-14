import { Injectable } from "@nestjs/common";

@Injectable()
export class DatabaseService {
    findAll():string {
        return 'findAll';
    }
}