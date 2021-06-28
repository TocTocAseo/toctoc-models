import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
@Entity()
export class SystemQuestion{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 500,
    })
    question: string;

    @Column({
        length: 1500,
    })
    answer: string;    

    @Column(() => Options)
    options: Options;
}