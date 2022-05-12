import {
  AfterLoad,
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  OneToOne,
  PrimaryColumn,
} from 'typeorm';
import { AccountType } from '../enums/account-type.enum';
import { Options } from './options.model';
import { ProfessionalSettingNotification } from './professional-setting-notification.model';
import { ProfessionalToken } from './professional-token.model';
import { ProfessionalNotification } from './professional-notification.model';
import { ProfessionalSchedule } from './professional-schedule.model';
import { Order } from './order.model';
import { Admin } from './admin.model';
import { ProfessionalPushNotification } from './professional-push-notification.model';
import { StatusProfessional } from '../enums/status_professional.enum';
import { SystemCity } from './system-city.model';

@Entity()
export class Professional {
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
    length: 800,
  })
  skill: string;

  @Column({
    length: 30,
  })
  phoneNumber: string;

  @Column({
    default: false,
  })
  verifyAccount: boolean;

  @Column({
    default: 'none',
    length: 250,
  })
  pdfProsecutor: string;

  @Column({
    default: 'none',
    length: 250,
  })
  pdfCV: string;

  @Column({
    type: 'enum',
    enum: AccountType,
    default: AccountType.App,
  })
  type: AccountType;

  @Column({
    default: 5,
  })
  rate: number;

  @Column({
    default: '',
  })
  verificationCode: string;

  @OneToMany(
    () => ProfessionalToken,
    professionalToken => professionalToken.professional
  )
  tokens: ProfessionalToken[];

  @OneToMany(
    () => ProfessionalNotification,
    professionalNotification => professionalNotification.professional,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  notifications: ProfessionalNotification[];

  @OneToOne(() => ProfessionalSettingNotification, notif => notif.professional)
  notificationSettings: ProfessionalSettingNotification;

  @OneToMany(() => ProfessionalSchedule, schedule => schedule.professional, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  schedule: ProfessionalSchedule[];

  @OneToMany(() => Order, item => item.professional, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  orders: Order[];

  @OneToMany(() => ProfessionalPushNotification, item => item.professional, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  pushNotification: ProfessionalPushNotification[];

  @ManyToOne(() => Admin, userControl => userControl.professional, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  userControl: Admin;

  @Column(() => Options)
  options: Options;

  @ManyToOne(() => SystemCity, item => item.professional, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    nullable: true,
  })
  city: SystemCity[];

  @AfterLoad()
  setPhotoUrl() {
    this.photoUrl = `${process.env.AWS_BUCKET}/${process.env.AWS_PROFESSIONAL}/${this.photoUrl}`;
  }
}
