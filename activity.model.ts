import {
  AfterLoad,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ActivityItemDescription } from './activity-item-description.model';

import { Options } from './options.model';
import { SubOrderActivity } from './suborder-activity.model';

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

  @Column()
  hours: number;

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

  @OneToMany(() => SubOrderActivity, item => item.activity, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  activities: SubOrderActivity[];

  @OneToMany(() => ActivityItemDescription, item => item.activity, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  itemsDescription: ActivityItemDescription[];

  @AfterLoad()
  setPhotoUrl() {
    this.photoUrl = `${process.env.AWS_BUCKET}/${process.env.AWS_ACTIVITY}/${this.photoUrl}`;
    this.icon = `${process.env.AWS_BUCKET}/${process.env.AWS_ACTIVITY}/${this.icon}`;
  }
}
