import {SelectOption} from "@interfaces/layouts/formField";
import {PaymentMethodObject} from "@interfaces/entities/payment-method";
import {ShippingMethodObject} from "@interfaces/entities/shipping-method";

export type CheckoutFormValues = {
    first_name: string,
    middle_name: string,
    last_name: string,
    phone: string,
    email: string,
    notes: string,

    payment_method: PaymentMethodObject | null,

    shipping_method: ShippingMethodObject | null,

    shop_id: string,

    np_area: string,
    np_city: SelectOption | null,
    np_warehouse: SelectOption | null,

    ukr_poshta_region: string,
    ukr_poshta_city: SelectOption | null,
    ukr_poshta_office: SelectOption | null,
    ukr_poshta_office_address: string,
    ukr_poshta_office_postcode: string,

    np_locality_full: SelectOption | null,
    np_locality_name: string,
    np_locality_type: string,
    np_area_name: string,
    np_street: SelectOption | null,
    np_house_number: string,
    np_apartment_number: string,

    rules: boolean,
};
