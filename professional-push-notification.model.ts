import { Column, Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Options } from './options.model';
import { ProfessionalPushSettingNotification } from './professional-push-setting-notification.model';
import { Professional } from './professional.model';

@Entity()
export class ProfessionalPushNotification {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Professional, item => item.pushNotification, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  professional: Professional;

  @ManyToOne(
    () => ProfessionalPushSettingNotification,
    item => item.notifications,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  notification: ProfessionalPushSettingNotification;

  @Column(() => Options)
  options: Options;
}
