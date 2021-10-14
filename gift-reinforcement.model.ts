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

  @Column(() => Options)
  options: Options;
}
