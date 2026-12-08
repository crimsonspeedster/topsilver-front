import {ShippingNovaPoshtaCourierObject} from "@interfaces/entities/orders";


type Props = {
    item: ShippingNovaPoshtaCourierObject;
}

const NPCourierData = (
    {
        item,
    }: Props
) => {
    const address = [
        item.np_locality_name,
        item.np_street_name,
        item.np_house_number,
        item.np_apartment_number,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className="text-muted">
            <p className="mb-2">{item.shipping_method_name}</p>

            {
                item.np_ttn &&
                <p className="mb-2">ТТН: {item.np_ttn}</p>
            }

            {
                address &&
                <p className="mb-0">{address}</p>
            }
        </div>
    );
}

export default NPCourierData;