import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {ServiceStatus} from './service-status.model';

@Entity()
export class Statuses{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 22,
    })
    name: string;
    @ManyToOne(() => ServiceStatus, serviceStatus => serviceStatus.status, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
      serviceStatus: ServiceStatus; 
    @Column(() => Options)
    options: Options;
}