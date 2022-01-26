import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
@Entity()
export class GiftFirtsTime {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('double', {
    default: 0,
  })
  discountPercent: number;

  @Column(() => Options)
  options: Options;
}
