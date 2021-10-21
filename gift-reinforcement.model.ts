import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { Options } from './options.model';
import { Gift } from './gift.model';
@Entity()
export class GiftReinforcement {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 10,
  })
  hours: string;

  @ManyToOne(() => Gift, item => item.giftReinforcement, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  gift: Gift;

  @Column(() => Options)
  options: Options;
}
