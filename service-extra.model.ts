import { Column,Entity,OneToMany,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {Statuses} from './statuses.model';
import {UserServiceExtra} from './user-service-extra.model';

@Entity()
export class ServiceExtra{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 50,
    })
    name: string;
    @Column({
        length: 230,
    })
    description: string;

    @Column({
        length: 250,
    })
    picture: string;

   
    @OneToMany(() => UserServiceExtra, userServiceExtra => userServiceExtra.serviceExtra, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    userServiceExtra: UserServiceExtra[]; 

    @Column(() => Options)
    options: Options;
}