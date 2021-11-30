import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { Order } from './order.model';

@Entity()
export class OrderGateway {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 100,
  })
  x_ref_payco: string;

  @Column({
    length: 100,
  })
  x_id_factura: string;

  @Column({
    length: 100,
  })
  x_description: string;

  @Column({
    length: 100,
  })
  x_amount: string;

  @Column({
    length: 100,
  })
  x_tax: string;

  @Column({
    length: 100,
  })
  x_bank_name: string;

  @Column({
    length: 100,
  })
  x_cardnumber: string;

  @Column({
    length: 100,
  })
  x_respuesta: string;

  @Column({
    length: 100,
  })
  x_response: string;

  @Column({
    length: 100,
  })
  x_approval_code: string;

  @Column({
    length: 100,
  })
  x_transaction_id: string;

  @Column({
    length: 100,
  })
  x_fecha_transaccion: string;

  @Column({
    length: 100,
  })
  x_cod_response: string;

  @Column({
    length: 100,
  })
  x_response_reason_text: string;

  @Column({
    length: 100,
  })
  x_errorcode: string;

  @Column({
    length: 100,
  })
  x_test_request: string;

  @ManyToOne(() => Order, item => item.orderGateway, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  order: Order;

  @Column(() => Options)
  options: Options;
}
