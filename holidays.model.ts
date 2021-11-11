import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
@Entity()
export class Holidays {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'date',
  })
  holiday: Date;

  @Column(() => Options)
  options: Options;
}
