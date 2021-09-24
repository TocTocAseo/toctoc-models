import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { Options } from './options.model';
import { Gift } from './gift.model';
@Entity()
export class GiftMachine {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 50,
  })
  name: string;

  @ManyToOne(() => Gift, gift => gift.giftMachine, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  gift: Gift;

  @Column(() => Options)
  options: Options;
}
