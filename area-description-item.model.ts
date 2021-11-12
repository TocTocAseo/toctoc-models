import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { AreaSectionDescription } from './area-section-description.model';
@Entity()
export class AreaDescriptionItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 150,
  })
  text: string;

  @OneToMany(() => AreaSectionDescription, item => item.item, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  items: AreaSectionDescription[];

  @Column(() => Options)
  options: Options;
}
