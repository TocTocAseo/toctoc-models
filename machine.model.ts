import { Column,Entity,OneToMany,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {ServiceRentMachine} from './service-rent-machine.model';
@Entity()
export class Machine{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 150,
    })
    name: string;

    @Column({
        length: 400,
    })
    description: string;    

    @Column({
        nullable: false,
        type: 'double', precision: 8, scale: 2
    })
    price: number;
    @Column() 
    photoUrl: string;   

    @OneToMany(() => ServiceRentMachine, serviceRentMachine => serviceRentMachine.machine, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
    })
    serviceRentMachine: ServiceRentMachine[];

    @Column(() => Options)
    options: Options;
}