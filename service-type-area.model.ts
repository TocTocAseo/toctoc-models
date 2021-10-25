import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { Options } from './options.model';
import { PropertyServiceType } from './property-service-type.model';
import { Area } from './area.model';
import { Order } from './order.model';
import { ServiceType } from './service-type.model';

@Entity()
export class ServiceTypeArea {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => ServiceType, item => item.serviceTypeAreas, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  serviceType: ServiceType;

  @ManyToOne(() => Area, item => item.serviceTypeAreas, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  area: Area;

  @Column(() => Options)
  options: Options;
}
