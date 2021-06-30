import { Column,Entity,OneToMany,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {ServiceArea} from './service-area.model';
import {Gift} from './gift.model';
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

    @OneToMany(() => ServiceArea, servicearea => servicearea.service, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
      servicearea: ServiceArea[];
    
    @OneToMany(()=>Gift, gift => gift.service,{
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
    })
    gift: Gift[];

    @Column(() => Options)
    options: Options;
}