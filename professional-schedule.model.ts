import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {Professional} from './professional.model';

@Entity()
export class ProfessionalSchedule{
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    day: number;
    
    @Column({
        length: 10,
    })
    hourInit: string;

    @Column({
        length: 10,
    })
    hourEnd: string;    

    @ManyToOne(()=> Professional, professional => professional.schedule,{
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    professional: Professional;

    @Column(() => Options)
    options: Options;
}