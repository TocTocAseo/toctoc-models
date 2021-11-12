import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { Area } from './area.model';
import { AreaSectionDescription } from './area-section-description.model';
@Entity()
export class AreaSection {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 150,
  })
  name: string;

  @ManyToOne(() => Area, item => item.areaSections, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  area: Area;

  @OneToMany(() => AreaSectionDescription, item => item.areaSection, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  areaSectionDescription: AreaSectionDescription[];

  @Column(() => Options)
  options: Options;
}
