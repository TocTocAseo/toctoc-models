import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import { ProfessionalHelpcenter } from '../enums/professional-helpcenter.enum';
import { Options } from './options.model';

@Entity()
export class SystemProfessionalHelpcenter {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 100,
  })
  resource: string;

  @Column({
    type: 'enum',
    enum: ProfessionalHelpcenter,
    default: ProfessionalHelpcenter.Whatsapp,
  })
  type: ProfessionalHelpcenter;

  @Column(() => Options)
  options: Options;
}
