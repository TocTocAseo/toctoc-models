import {
  AfterLoad,
  Column,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryColumn,
} from 'typeorm';
import { BaseUser } from '../../api/interfaces/base-user.interface';
import { AccountType } from '../enums/account-type.enum';
import { Options } from './options.model';
import { UserSettingNotification } from './user-setting-notification.model';
import { UserToken } from './user-token.model';
import { UserNotification } from './user-notification.model';
import { UserAddress } from './user-address.model';
import { Order } from './order.model';
import { CouponUser } from './coupon-user.model';
import { UserPushNotification } from './user-push-notification.model';
import { Pet } from './pet.model';
import { UserPet } from './user-pet.model';
import { UserContactOptions } from './user-contact-options.model';
import { UserSocialNetwork } from './user-social-network.model';
@Entity()
export class User implements BaseUser {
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
    nullable: true,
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
    default: '',
  })
  verificationCode: string;

  @Column({ nullable: true })
  photoUrl: string;

  @Column({
    length: 30,
    default: 'none',
  })
  pet: string;

  @Column({
    length: 30,
    default: 'none',
  })
  phoneNumber: string;

  @Column({
    default: false,
  })
  verifyAccount: boolean;

  @Column({
    nullable: true,
  })
  birthday: Date;

  @Column({
    type: 'enum',
    enum: AccountType,
    default: AccountType.App,
  })
  type: AccountType;

  @OneToMany(() => UserToken, userToken => userToken.user)
  tokens: UserToken[];

  @OneToOne(() => UserSettingNotification, notif => notif.user)
  notificationSettings: UserSettingNotification;

  @OneToMany(() => UserNotification, notifications => notifications.user, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  notifications: UserNotification[];

  @OneToMany(() => UserAddress, address => address.user, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  address: UserAddress[];

  @OneToMany(() => Order, item => item.user, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  orders: Order[];

  @OneToMany(() => CouponUser, item => item.user, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  couponUsers: CouponUser[];

  @OneToMany(() => UserPushNotification, item => item.user, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  pushNotification: UserPushNotification[];

  @OneToMany(() => UserPet, item => item.user, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  userPets: UserPet[];

  @OneToMany(() => UserSocialNetwork, item => item.user, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  userSocialNetwork: UserSocialNetwork[];

  @OneToMany(() => UserContactOptions, item => item.user, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  userContactOption: UserContactOptions[];

  @Column(() => Options)
  options: Options;

  @AfterLoad()
  setPhotoUrl() {
    this.photoUrl = `${process.env.AWS_BUCKET}/${process.env.AWS_USER}/${this.photoUrl}`;
  }
}
