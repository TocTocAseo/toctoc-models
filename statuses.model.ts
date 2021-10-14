import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { Options } from './options.model';
import { SuborderStatus } from './suborder-status.model';

@Entity()
export class Statuses {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 22,
  })
  name: string;

  @Column(() => Options)
  options: Options;
}
