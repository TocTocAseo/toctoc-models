import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {UserProfessional} from './user-professional.model';

@Entity()
export class UserProfessionalSchedule{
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

    @ManyToOne(()=> UserProfessional, userProfessional => userProfessional.schedule,{
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    userProfessional: UserProfessional;

    @Column(() => Options)
    options: Options;
}