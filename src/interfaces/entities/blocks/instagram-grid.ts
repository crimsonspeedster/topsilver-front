import {InstagramPostObject} from "@interfaces/entities/instagram";

export type InstagramGridObject = {
    title: string;
    subtitle?: string | null;
    instagram_link?: string | null;
    posts: InstagramPostObject[];
}

export type InstagramGridLayoutObject = {
    layout: 'InstagramGrid';
    attributes: InstagramGridObject;
}