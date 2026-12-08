import LocalPickup from "@src/components/Checkout/Shipping/LocalPickup";
import NPCourier from "@src/components/Checkout/Shipping/NPCourier";
import NPWarehouse from "@src/components/Checkout/Shipping/NPWarehouse";
import UkrPoshtaWarehouse from "@src/components/Checkout/Shipping/UkrPoshtaWarehouse";

type Props = {
    type: string;
}

const ShippingMethodItem = (
    {
        type,
    }: Props
) => {
    switch (type) {
        case 'nova_poshta_warehouse':
            return (
                <NPWarehouse />
            );
        case 'nova_poshta_courier':
            return (
                <NPCourier />
            );
        case 'ukr_poshta':
            return (
                <UkrPoshtaWarehouse />
            );
        default:
            return (
                <LocalPickup />
            );
    }
}

export default ShippingMethodItem;
