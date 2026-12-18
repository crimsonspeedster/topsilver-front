import Link from "next/link";
import ContactsNavItem from "@src/components/Footer/ContactsNavItem";
import {ContactItemLinkLayoutObject, ContactItemTextLayoutObject} from "@interfaces/entities/blocks/contact-item";


type Props = {
    title?: string | null;
    contacts: (ContactItemTextLayoutObject | ContactItemLinkLayoutObject)[];
};

const ContactsNav = (
    {
        title,
        contacts,
    }: Props
) => {
    return (
        <div>
            {
                title &&
                <h5 className="menu-title corporate-color">{title}</h5>
            }

            <div className="contacts-nav">
                {
                    contacts.map((item, index) => {
                        if (item.layout  === 'ContactItemLink') {
                            return (
                                <a
                                    key={index}
                                    className="d-flex align-items-start text-muted gap-2"
                                    href={item.attributes.link}
                                    target="_blank"
                                    rel="noopener noreferrer noindex"
                                >
                                    <ContactsNavItem
                                        title={item.attributes.title}
                                        image={item.attributes.image}
                                    />
                                </a>
                            );
                        }

                        return (
                            <div
                                key={index}
                                className="d-flex align-items-start text-muted gap-2"
                            >
                                <ContactsNavItem
                                    title={item.attributes.title}
                                    image={item.attributes.image}
                                />
                            </div>
                        );
                    })
                }
            </div>
        </div>
    );
};

export default ContactsNav;