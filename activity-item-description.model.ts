import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Activity } from './activity.model';
import { Options } from './options.model';

@Entity()
export class ActivityItemDescription {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 300,
  })
  name: string;

  @ManyToOne(() => Activity, item => item.itemsDescription, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  activity: Activity;

  @Column(() => Options)
  options: Options;
}
