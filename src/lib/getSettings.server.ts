import axiosClient from "@lib/axiosClient";
import {SettingsPromiseObject} from "@interfaces/entities/settings";


export const getSettingsSSR = async (): Promise<SettingsPromiseObject[]> => {
    console.log("SETTINGS");

    try {
        const res = await axiosClient.get('/settings');

        console.log(res);

        return res.data.data;
    }
    catch (error) {
        return [];
    }
}

export const getSettingSSR = async (key: string): Promise<SettingsPromiseObject|undefined> => {
    try {
        const res = await axiosClient.get(`/settings/${key}`);

        return res.data.data;
    }
    catch (error) {
        return undefined;
    }
}