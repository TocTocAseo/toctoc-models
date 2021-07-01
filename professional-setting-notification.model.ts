import {
    Column,
    Entity,
    JoinColumn,
    OneToOne,
    PrimaryGeneratedColumn,
  } from 'typeorm';
  //import { BaseSettingNotification } from '../../api/interfaces/base-setting-notification.interface';
  import { Options } from './options.model';
  import { Professional } from './professional.model';
  
  @Entity()
  export class ProfessionalSettingNotification {
    @PrimaryGeneratedColumn()
    id: number;
  
    @OneToOne(() => Professional, professional => professional.notificationSettings, {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    })
    @JoinColumn()
    professional: Professional;
  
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
  