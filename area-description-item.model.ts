import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {Area} from './area.model';
@Entity()
export class AreaDescriptionItem{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 150,
    })
    text: string;
 

    @ManyToOne(() => Area, area => area.areaDescriptionItem, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    area: Area;

    @Column(() => Options)
    options: Options;
}