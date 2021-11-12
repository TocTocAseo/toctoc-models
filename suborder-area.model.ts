import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { Options } from './options.model';
import { Area } from './area.model';
import { Suborder } from './suborder.model';

@Entity()
export class SubOrderArea {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  quantity: number;

  @ManyToOne(() => Suborder, item => item.areas, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  suborder: Suborder;

  @ManyToOne(() => Area, area => area.primaryArea, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  area: Area;

  @Column(() => Options)
  options: Options;
}
