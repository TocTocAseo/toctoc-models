import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { Machine } from './machine.model';
import { GiftType } from '../enums/gift-type.enum';
import { GiftProperty } from './gift-property.model';
@Entity()
export class Gift {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('double', {
    default: 0,
  })
  discountPercent: number;

  @Column({
    length: 50,
  })
  name: string;

  @Column({
    default: 0,
  })
  hours: number;

  @Column({
    type: 'enum',
    enum: GiftType,
    default: GiftType.Discount,
  })
  giftType: GiftType;

  @ManyToOne(() => Machine, item => item.giftMachine, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  machine: Machine;

  @OneToMany(() => GiftProperty, item => item.giftProperties, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    nullable: true,
  })
  gift: GiftProperty[];

  @Column(() => Options)
  options: Options;
}
