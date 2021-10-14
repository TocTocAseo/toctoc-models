import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { Statuses } from './statuses.model';
import { Suborder } from './suborder.model';

@Entity()
export class SuborderStatus {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Suborder, item => item.suborderStatuses, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  suborder: Suborder;

  @Column(() => Options)
  options: Options;
}
