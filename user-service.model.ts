import { Column,Entity,ManyToOne,OneToOne,OneToMany,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {Service} from './service.model';
import {Area} from './area.model';
import {ServiceStatus} from './service-status.model';
import {UserServiceExtra} from './user-service-extra.model';
import {ServiceRentMachine} from './service-rent-machine.model';
import {UserServiceGift} from './user-service-gift.model';
import {UserServicePicture} from './user-service-picture.model';
import {UserServicePaymentInfo} from './user-service-paymentinfo.model';
@Entity()
export class UserService{
    @PrimaryGeneratedColumn()
    id:number;
    @Column({
        length: 50,
    })

    @Column({
        length: 5,
    })
    hours: string
 
    @Column({
        nullable: false,
        type: 'double', precision: 8, scale: 2
    })
    tip: number;

    @Column({
        nullable: false,
        type: 'double', precision: 8, scale: 2
    })
    discount: number;

    @Column({
        nullable: false,
        type: 'double', precision: 8, scale: 2
    })
    subtotal: number;    
    @Column({
        nullable: false,
        type: 'double', precision: 8, scale: 2
    })
    total: number;    
        
    @Column({
        nullable: false,
        type: 'double', precision: 8, scale: 2
    })
    homeMeters: number;

    @Column({
        default: 0,    
    })
    calificationService: number; 

    @Column({
        default: 0,    
    })
    calificationProfessional: number; 

    @Column({
        length: 20,
    })
    phone: string;

    @Column({
        length: 300,
    })
    comment: string    

    @Column()
    dateService: Date;

    @Column({
        length: 10
    })
    hourInit: string;

    @Column({
        length: 10
    })
    hourEnd: string;    

    @OneToMany(()=>ServiceStatus, serviceStatus => serviceStatus.userService,{
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
    })
    serviceStatus: ServiceStatus[];
    @OneToMany(()=>UserServiceExtra, userServiceExtra => userServiceExtra.userService,{
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
    })
    userServiceExtra: UserServiceExtra[];    
    @OneToMany(()=>ServiceRentMachine, serviceRentMachine => serviceRentMachine.userService,{
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
    })
    serviceRentMachine: ServiceRentMachine[];
    @OneToMany(()=>UserServiceGift, userServiceGift => userServiceGift.userService,{
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
    })
    userServiceGift: UserServiceGift[];   
    
    @OneToMany(()=>UserServicePicture, UserServicePicture => UserServicePicture.userService,{
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
    })
    UserServicePicture: UserServicePicture[];       
    @OneToOne(()=>UserServicePaymentInfo, userServicePaymentInfo => userServicePaymentInfo.userService,{
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
    })
    userServicePaymentInfo: UserServicePaymentInfo;     
    @Column(() => Options)
    options: Options;
}