import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {Statuses} from './statuses.model';
import {UserService} from './user-service.model';

@Entity()
export class ServiceStatus{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 10,
    })
    hourUpdate: string;

    @ManyToOne(() => Statuses, status => status.serviceStatus, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    status: Statuses; 
    @ManyToOne(() => UserService, userService => userService.serviceStatus, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    userService: UserService;     

    @Column(() => Options)
    options: Options;
}