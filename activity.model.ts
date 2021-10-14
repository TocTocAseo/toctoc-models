import {
  AfterLoad,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { OrderActivity } from './order-activity.model';

@Entity()
export class Activity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 150,
  })
  name: string;

  @Column({
    length: 300,
  })
  description: string;

  @Column({
    length: 500,
    nullable: true,
  })
  items: string;

  @Column({
    length: 200,
    nullable: true,
  })
  exceptions: string;

  @Column({
    nullable: false,
    type: 'double',
    precision: 10,
    scale: 2,
  })
  price: number;

  @Column()
  photoUrl: string;

  @Column()
  icon: string;

  @Column(() => Options)
  options: Options;

  @OneToMany(() => OrderActivity, item => item.activity, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  activities: OrderActivity[];

  @AfterLoad()
  setPhotoUrl() {
    this.photoUrl = `${process.env.AWS_BUCKET}/${process.env.AWS_ACTIVITY}/${this.photoUrl}`;
    this.icon = `${process.env.AWS_BUCKET}/${process.env.AWS_ACTIVITY}/${this.icon}`;
  }
}
