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
import { UserFaqAnswer } from './user-faq-answer.model';
import { UserPushNotification } from './user-push-notification.model';

@Entity()
export class UserFaq {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 300,
  })
  name: string;

  @Column(() => Options)
  options: Options;

  @OneToMany(() => UserFaqAnswer, item => item.faq, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  answers: UserFaqAnswer[];
}
