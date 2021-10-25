import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { Options } from './options.model';
import { Gift } from './gift.model';
import { DescribeImagesFilter } from 'aws-sdk/clients/ecr';
@Entity()
export class GiftDiscount {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('double')
  discountPercent: number;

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
