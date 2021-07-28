import {
    Column,
    Entity,
    JoinColumn,
    OneToOne,
    PrimaryGeneratedColumn,
  } from 'typeorm';
  import { BaseSettingNotification } from '../../api/interfaces/base-setting-notification.interface';
  import { Options } from './options.model';
  import { Admin } from './admin.model';
  
  @Entity()
  export class AdminSettingNotification {
    @PrimaryGeneratedColumn()
    id: number;
  
    @OneToOne(() => Admin, admin => admin.notificationSettings, {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    })
    @JoinColumn()
    admin: Admin;
  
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
  