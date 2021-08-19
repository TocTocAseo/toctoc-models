import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {ServiceArea} from './service-area.model';
import {Machine} from './machine.model';
@Entity()
export class MachineDescriptionItem{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 150,
    })
    text: string;
 

    @ManyToOne(() => Machine, machine => machine.machineDescriptionItem, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    machine: Machine;

    @Column(() => Options)
    options: Options;
}