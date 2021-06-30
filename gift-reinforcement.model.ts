import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {Service} from './service.model';
import {Gift} from './gift.model';
@Entity()
export class GiftReinforcement{
    @PrimaryGeneratedColumn()
    id:number;

    @ManyToOne(()=>Gift, gift => gift.giftReinforcement,{
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
    })
    gift: Service;


    @Column({
        length: 10,
    })
    hours: string;
     
    @Column(() => Options)
    options: Options;
  
}