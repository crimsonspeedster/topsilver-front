"use client";

import {MenuObject} from "@interfaces/entities/menu";
import {useTranslations} from "next-intl";
import LogoBlock from "@src/components/Headers/LogoBlock";
import ContactsNav from "@src/components/Footer/ContactsNav";
import Subscribe from "@src/components/Footer/Subscribe";
import FooterMenu from "@src/components/Footer/FooterMenu";
import {ContactItemLinkLayoutObject, ContactItemTextLayoutObject} from "@interfaces/entities/blocks/contact-item";
import Image from "next/image";
import LogoVisaMaster from '@assets/images/logo/visamaster.webp';
import LogoWayForPay from '@assets/images/logo/wayforpay.webp';


type Props = {
    footerMenuFirst?: MenuObject;
    footerMenuSecond?: MenuObject;
    footerMenuThird?: MenuObject;
    logo: string;
    description?: string | null;
    contacts?: (ContactItemTextLayoutObject | ContactItemLinkLayoutObject)[];
    social?: (ContactItemTextLayoutObject | ContactItemLinkLayoutObject)[];
    subscribeDescription?: string | null;
};

const FooterLingeries = (
    {
        footerMenuFirst,
        footerMenuSecond,
        footerMenuThird,
        logo,
        description,
        contacts,
        social,
        subscribeDescription,
    }: Props
) => {
    const tCommon = useTranslations('Common');

    return (
        <footer className="footer footer-lingerie">
            <div className="container">
                <LogoBlock
                    logo={logo}
                    className="d-block w-max"
                />

                <div
                    className="accordion row mt-4"
                    id="footer-accordion"
                >
                    <div className="col-md-4 col-lg-3 mb-2 footer-accordion-item">

                        {
                            description &&
                            <div
                                className="text-muted mb-4"
                                dangerouslySetInnerHTML={{
                                    __html: description
                                }}
                            />
                        }

                        {
                            ((contacts && contacts.length > 0) || (social && social.length > 0)) &&
                            <div className="d-flex flex-column gap-4">
                                {
                                    contacts && contacts.length > 0 &&
                                    <ContactsNav
                                        title={tCommon('contacts_title')}
                                        contacts={contacts}
                                    />
                                }

                                {
                                    social && social.length > 0 &&
                                    <ContactsNav
                                        title={tCommon('social_title')}
                                        contacts={social}
                                    />
                                }
                            </div>
                        }

                        <ul className="icons-list mt-4">
                            <li>
                                <Image
                                    src={LogoVisaMaster}
                                    alt="visa mastercard"
                                    width={80}
                                    height={25}
                                />
                            </li>

                            <li>
                                <Image
                                    src={LogoWayForPay}
                                    alt="wayforpay"
                                    width={100}
                                    height={20}
                                />
                            </li>
                        </ul>
                    </div>

                    {
                        footerMenuFirst &&
                        <FooterMenu
                            menu={footerMenuFirst}
                        />
                    }

                    {
                        footerMenuSecond &&
                        <FooterMenu
                            menu={footerMenuSecond}
                        />
                    }

                    {
                        footerMenuThird &&
                        <FooterMenu
                            menu={footerMenuThird}
                        />
                    }

                    <Subscribe
                        description={subscribeDescription}
                    />
                </div>
            </div>
        </footer>
    );
}

export default FooterLingeries;