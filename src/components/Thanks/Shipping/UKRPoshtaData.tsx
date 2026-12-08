import {ShippingUKRPoshtaObject} from "@interfaces/entities/orders";


type Props = {
    item: ShippingUKRPoshtaObject;
}

const UKRPoshtaData = (
    {
        item
    }: Props
) => {
    const city = [
        item.ukr_poshta_city_name,
        item.ukr_poshta_region_name && `(${item.ukr_poshta_region_name})`,
    ]
        .filter(Boolean)
        .join(" ");

    const office = [
        item.ukr_poshta_office_address,
        item.ukr_poshta_office_postcode &&
        `(${item.ukr_poshta_office_postcode})`,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className="text-muted">
            <p className="mb-2">{item.shipping_method_name}</p>

            {
                city &&
                <p className="mb-2">{city}</p>
            }

            {
                office &&
                <p className="mb-0">{office}</p>
            }
        </div>
    );
};

export default UKRPoshtaData;