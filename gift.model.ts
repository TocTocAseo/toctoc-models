import { Column,Entity,ManyToOne,OneToMany,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {Service} from './service.model';
import {GiftMachine} from './gift-machine.model';
import {GiftReinforcement} from './gift-reinforcement.model';
import {GiftDiscount} from './gift-discount.model';
import {UserServiceGift} from './user-service-gift.model';
@Entity()
export class Gift{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 10,
    })
    hours: string;

    @Column()
    quantityServices: number;    

    @ManyToOne(()=>Service, service => service.gift,{
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
    })
    service: Service;
    @OneToMany(()=>GiftMachine, giftMachine => giftMachine.gift,{
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
    })
    giftMachine: GiftMachine[];
    @OneToMany(()=>GiftReinforcement, giftReinforcement => giftReinforcement.gift,{
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
    })
    giftReinforcement: GiftReinforcement[];
    @OneToMany(()=>GiftDiscount, giftDiscount => giftDiscount.gift,{
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
    })
    giftDiscount: GiftDiscount[];    
   
    @OneToMany(()=>UserServiceGift, userServiceGift => userServiceGift.gift,{
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
    })
    userServiceGift: UserServiceGift[];    

    @Column(() => Options)
    options: Options;
}