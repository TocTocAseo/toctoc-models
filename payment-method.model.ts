import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
@Entity()
export class PaymentMethod{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 50,
    })
    name: string;

    @Column(() => Options)
    options: Options;
}