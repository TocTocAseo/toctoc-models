import { SystemCity } from './system-city.model';
import { SystemCountry } from './system-country.model';
import { UserSettingNotification } from './user-setting-notification.model';
import { UserToken } from './user-token.model';
import { User } from './user.model';
import { UserNotification } from './user-notification.model';
import { UserAddress } from './user-address.model';
import { SystemVersion } from './system-version.model';
import { SystemState } from './system-state.model';
import { UserProfessional } from './user-professional.model';
import { UserProfessionalToken } from './user-professional-token.model';
import { UserProfessionalNotification } from './user-professional-notification.model';
import { UserProfessionalSettingNotification } from './user-professional-setting-notification.model';
import { UserProfessionalSchedule } from './user-professional-schedule.model';
import { UserAdminbo } from './user-adminbo.model';
import { PaymentMethod } from './payment-method.model';
import { SystemQuestion } from './system-question.model';
import { Service } from './service.model';
import { Area } from './area.model';
import { ServiceArea } from './service-area.model';
import { Statuses } from './statuses.model';
import { ServiceStatus } from './service-status.model';
import { UserService } from './user-service.model';
import { UserServiceExtra } from './user-service-extra.model';
import { UserServicePicture } from './user-service-picture.model';
import { UserServicePaymentInfo } from './user-service-paymentinfo.model';
import { ServiceExtra } from './service-extra.model';
import { Machine } from './machine.model';
import { ServiceRentMachine } from './service-rent-machine.model';
import { Gift } from './gift.model';
import { UserServiceGift } from './user-service-gift.model';
import { GiftDiscount } from './gift-discount.model';
import { GiftMachine } from './gift-machine.model';
import { GiftReinforcement } from './gift-reinforcement.model';

export default [
  User,
  UserToken,
  UserSettingNotification,
  UserNotification,
  UserAddress,
  SystemVersion,
  SystemCountry,
  SystemState,
  SystemCity,
  UserProfessional,
  UserProfessionalToken,
  UserProfessionalNotification,
  UserProfessionalSettingNotification,
  UserProfessionalSchedule,
  UserAdminbo,
  PaymentMethod,
  SystemQuestion,
  Service,
  Area,
  ServiceArea,
  Statuses,
  ServiceStatus,
  ServiceExtra,
  UserService,
  UserServiceExtra,
  UserServicePicture,
  UserServicePaymentInfo,
  Machine,
  ServiceRentMachine,
  Gift,
  UserServiceGift,
  GiftDiscount,
  GiftMachine,
  GiftReinforcement
];
