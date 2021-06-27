import {
    Column,
    Entity,
    JoinColumn,
    OneToOne,
    PrimaryGeneratedColumn,
  } from 'typeorm';
  //import { BaseSettingNotification } from '../../api/interfaces/base-setting-notification.interface';
  import { Options } from './options.model';
  import { UserProfessional } from './user-professional.model';
  
  @Entity()
  export class UserProfessionalSettingNotification {
    @PrimaryGeneratedColumn()
    id: number;
  
    @OneToOne(() => UserProfessional, UserProfessional => UserProfessional.notificationSettings, {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    })
    @JoinColumn()
    UserProfessional: UserProfessional;
  
    @Column({
      type: 'boolean',
    })
    sms: boolean;
  
    @Column({
      type: 'boolean',
    })
    push: boolean;
  
    @Column({
      type: 'boolean',
    })
    email: boolean;
  
    @Column(() => Options)
    options: Options;
  }
  