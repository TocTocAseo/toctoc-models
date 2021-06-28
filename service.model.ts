import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
@Entity()
export class Service{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 50,
    })
    name: string;

    @Column({
        length: 50,
    })
    description: string;    

    @Column({
        length: 250
    })
    photoUrl: string;

    @Column(() => Options)
    options: Options;
}