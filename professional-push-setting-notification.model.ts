import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Admin } from './admin.model';

import { Options } from './options.model';
import { ProfessionalPushNotification } from './professional-push-notification.model';

@Entity()
export class ProfessionalPushSettingNotification {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    default: 'push',
    length: 5,
  })
  type: string;

  @Column({
    length: 300,
  })
  message: string;

  @Column({
    length: 50,
  })
  title: string;

  @Column(() => Options)
  options: Options;

  @OneToMany(() => ProfessionalPushNotification, item => item.notification, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  notifications: ProfessionalPushNotification[];
}
