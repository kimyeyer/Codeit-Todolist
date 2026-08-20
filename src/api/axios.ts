import { AxiosRequestConfig } from "axios";
import client from "./client";

/* get 요청 */
export const getAxiosFunc = async <P = unknown, T = unknown>(
    url: string,
    params?: P,
): Promise<T> => {
    const { data } = await client.get<T>(url, { params });

    return data;
};
/* post 요청 */
export const postAxiosFunc = async <P = unknown, T = unknown>(
    url: string,
    body: P,
    config?: AxiosRequestConfig,
): Promise<T> => {
    const { data } = await client.post<T>(url, body, config);
    return data;
};
/* patch 요청 */
export const patchAxiosFunc = async <P = unknown, T = unknown>(
    url: string,
    body: P,
    config?: AxiosRequestConfig,
): Promise<T> => {
    const { data } = await client.patch<T>(url, body, config);
    return data;
};
/* delete요청 */
export const deleteAxiosFunc = async <T = unknown>(
    url: string,
    config?: AxiosRequestConfig,
): Promise<T> => {
    const { data } = await client.delete<T>(url, config);
    return data;
};