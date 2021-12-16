import { Column, Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Options } from './options.model';
import { UserFaq } from './user-faq.model';
import { UserPushSettingNotification } from './user-push-setting-notification.model';
import { User } from './user.model';

@Entity()
export class UserFaqAnswer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 300,
  })
  name: string;

  @ManyToOne(() => UserFaq, item => item.answers, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  faq: UserFaq;

  @Column(() => Options)
  options: Options;
}
