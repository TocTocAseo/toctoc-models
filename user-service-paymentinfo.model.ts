import { Column,Entity,OneToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {UserService} from './user-service.model';
@Entity()
export class UserServicePaymentInfo{
    @PrimaryGeneratedColumn()
    id:number;
    @Column(
        {length:50 }
    )
    reference: string;
    @Column(
        {length:50 }
    )
    nit: string;    
    @Column(
        {length:150 }
    )
    bankName: string;
    @Column(
        {length:250 }
    )
    company: string;    
    @Column(
        {length:50 }
    )
    transactionState: string;
    @OneToOne(()=>UserService, userService => userService.userServicePaymentInfo,{
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
    })
    userService: UserService;       
         
    @Column(() => Options)
    options: Options;
}