import { Column, Entity, OneToMany, OneToOne, PrimaryColumn } from 'typeorm';
import { AccountType } from '../enums/account-type.enum';
import { Options } from './options.model';
import { UserProfessionalSettingNotification } from './user-professional-setting-notification.model';
import { UserProfessionalToken } from './user-professional-token.model';
import { UserProfessionalNotification } from './user-professional-notification.model';
import { UserProfessionalSchedule } from './user-professional-schedule.model';

@Entity()
export class UserProfessional {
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
  ocupation: string;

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
    length: 800
  })
  skill: string;

  @Column({
    length: 30
  })
  phoneNumber: string;

  @Column({
    default: false,
  })
  verifyAccount: boolean;

  @Column({
    default: 'none',
    length: 250
  })
  pdfProsecutor: string;

  @Column({
    default: 'none',
    length: 250
  })
  pdfCV: string;  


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
 
  @OneToMany(()=>UserProfessionalSchedule, schedule => schedule.userProfessional,{
    onDelete:'CASCADE',
    onUpdate:'CASCADE'
  })
  schedule: UserProfessionalSchedule[];

  @Column(() => Options)
  options: Options;
}
