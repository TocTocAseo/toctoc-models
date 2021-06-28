import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {Service} from './service.model';
import {Area} from './area.model';
@Entity()
export class ServiceArea{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 50,
    })
    name: string;
    @ManyToOne(() => Service, service => service.servicearea, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    service: Service;
  
    @ManyToOne(() => Area, area => area.servicearea, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
      area: Service;    

    @Column(() => Options)
    options: Options;
}