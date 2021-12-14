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

  @Column({
    length: 50,
  })
  name: string;

  @Column({
    length: 10,
  })
  color: string;

  @OneToMany(() => Suborder, item => item.suborderStatus, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  suborder: Suborder[];

  @Column(() => Options)
  options: Options;
}
