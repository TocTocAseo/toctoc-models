import { Column, Entity, OneToMany, OneToOne, PrimaryColumn } from 'typeorm';
import { AccountType } from '../enums/account-type.enum';
import { Options } from './options.model';
import { AdminToken } from './admin-token.model';
import { Professional } from './professional.model';
import { AdminSettingNotification } from './admin-setting-notification.model';
@Entity()
export class Admin {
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

  @Column({
    length: 20,
  })
  recoveryCode: string;

  @Column({ nullable: true })
  photoUrl: string;


  @Column({
    length: 20,
  })
  phoneNumber: string;

  @Column({
    default: ''
  })
  verificationCode: string;
  @Column({
    type: 'enum',
    enum: AccountType,
    default: AccountType.App,
  })
  type: AccountType;
  @Column({
    length: 20,
    default: 'admin'
  })
  role: string;

  @OneToMany(() => AdminToken, adminToken => adminToken.user)
  tokens: AdminToken[];

  @OneToOne(() => AdminSettingNotification, notif => notif.user)
  notificationSettings: AdminSettingNotification;

  @OneToMany(() => Professional, professional => professional.userControl)
  professional: Professional[];

  @Column(() => Options)
  options: Options;
}
