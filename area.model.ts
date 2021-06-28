import { Column,Entity,OneToMany,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {ServiceArea} from './service-area.model';
@Entity()
export class Area{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 50,
    })
    name: string;

    @Column({
        length: 50,
    })
    description: string;    

    @Column({
        length: 250
    })
    photoUrl: string;

    @Column({
        default: 0
    })
    hasQuantity: number;    

    @OneToMany(() => ServiceArea, servicearea => servicearea.area, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
      servicearea: ServiceArea[];

    @Column(() => Options)
    options: Options;
}