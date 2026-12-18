import { BannersObject} from "@interfaces/entities/blocks/banners";
import { Col, Row } from 'react-bootstrap'
import BannersItem from "@src/components/Blocks/BannersItem";


const Banners = (props: BannersObject) => {
    const banners_layout_type: string = props.layout_type ?? '3x3';

    return (
        <section className="banner-section py-5">
            <div className="container">
                <div className={`banner-section__row banner-section__row--${banners_layout_type}`}>
                    {
                        props.banners.map((item, index) => (
                            <BannersItem
                                key={index}
                                item={item.attributes}
                            />
                        ))
                    }
                </div>
            </div>
        </section>
    );
}

export default Banners;