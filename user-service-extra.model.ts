import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {UserService} from './user-service.model';
import {ServiceExtra} from './service-extra.model'

@Entity()
export class UserServiceExtra{
    @PrimaryGeneratedColumn()
    id:number;
   
    @ManyToOne(() => UserService, userService => userService.userServiceExtra, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    userService: UserService;

    @ManyToOne(() => ServiceExtra, serviceExtra => serviceExtra.userServiceExtra, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    serviceExtra: ServiceExtra;

    @Column(() => Options)
    options: Options;
}