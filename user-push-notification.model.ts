import { Column, Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Options } from './options.model';
import { UserPushSettingNotification } from './user-push-setting-notification.model';
import { User } from './user.model';

@Entity()
export class UserPushNotification {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, item => item.pushNotification, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  user: User;

  @ManyToOne(() => UserPushSettingNotification, item => item.notifications, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  notification: UserPushSettingNotification;

  @Column(() => Options)
  options: Options;
}
