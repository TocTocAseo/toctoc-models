import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { Options } from './options.model';
import { Gift } from './gift.model';
import { Machine } from './machine.model';
@Entity()
export class GiftMachine {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Gift, gift => gift.giftMachine, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  gift: Gift;

  @ManyToOne(() => Machine, item => item.giftMachine, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  machines: Machine;

  @Column(() => Options)
  options: Options;
}
