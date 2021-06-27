import { Column, Entity, OneToMany, OneToOne, PrimaryColumn } from 'typeorm';
import { BaseUser } from '../../api/interfaces/base-user.interface';
import { AccountType } from '../enums/account-type.enum';
import { Options } from './options.model';
import { UserProfessionalSettingNotification } from './user-professional-setting-notification.model';
import { UserProfessionalToken } from './user-professional-token.model';
import { UserProfessionalNotification } from './user-professional-notification.model';

@Entity()
export class UserProfessional /*implements BaseUser */{
  @PrimaryColumn({
    length: 36,
  })
  id: string;

  @Column({
    length: 50,
  })
  fullname: string;

  @Column({
    length: 50,
  })
  email: string;

  @Column({
    length: 250,
  })
  password: string;

  @Column({ nullable: true })
  photoUrl: string;

  @Column({
    type: 'enum',
    enum: AccountType,
    default: AccountType.App,
  })
  type: AccountType;

  @OneToMany(() => UserProfessionalToken, userProfessionalToken => userProfessionalToken.UserProfessional)
  tokens: UserProfessionalToken[];

  @OneToMany(()=>UserProfessionalNotification, userProfessionalNotification => userProfessionalNotification.userProfessional,{
    onDelete:'CASCADE',
    onUpdate:'CASCADE'
  })
  notifications: UserProfessionalNotification[];
  @OneToOne(() => UserProfessionalSettingNotification, notif => notif.UserProfessional)
  notificationSettings: UserProfessionalSettingNotification;

  @Column({
    default: '',
  })
  verificationCode: string;

  @Column(() => Options)
  options: Options;
}
