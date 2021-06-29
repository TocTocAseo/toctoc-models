import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';
import {Machine} from './machine.model';
import {UserService} from './user-service.model';
import {Options} from './options.model';
@Entity()
export class ServiceRentMachine{
    @PrimaryGeneratedColumn()
    id:number;
   
    @ManyToOne(() => Machine, machine => machine.serviceRentMachine, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
    })
    machine: Machine; 

    @ManyToOne(() => UserService, userService => userService.serviceRentMachine, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
    })
    userService: UserService; 

    @Column(() => Options)
    options: Options;
}