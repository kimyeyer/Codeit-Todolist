import { AxiosRequestConfig } from "axios";
import client from "./client";

/**
 * GET 요청을 수행하는 공통 함수입니다.
 * 
 * @template P - 쿼리 파라미터 객체의 타입
 * @template T - 응답 데이터의 타입
 * @param {string} url - 요청을 보낼 API 경로 (baseURL 이후 경로)
 * @param {P} [params] - API 요청 쿼리 파라미터
 * @returns {Promise<T>} API 응답 데이터
 */
export const getAxiosFunc = async <P = unknown, T = unknown>(
    url: string,
    params?: P,
): Promise<T> => {
    const { data } = await client.get<T>(url, { params });

    return data;
};

/**
 * POST 요청을 수행하는 공통 함수입니다.
 * 
 * @template P - 요청 바디 데이터의 타입
 * @template T - 응답 데이터의 타입
 * @param {string} url - 요청을 보낼 API 경로
 * @param {P} body - 요청 바디에 담을 데이터
 * @param {AxiosRequestConfig} [config] - 추가적인 Axios 요청 설정
 * @returns {Promise<T>} API 응답 데이터
 */
export const postAxiosFunc = async <P = unknown, T = unknown>(
    url: string,
    body: P,
    config?: AxiosRequestConfig,
): Promise<T> => {
    const { data } = await client.post<T>(url, body, config);
    return data;
};

/**
 * PATCH 요청을 수행하는 공통 함수입니다.
 * 
 * @template P - 수정할 필드를 담은 요청 바디의 타입
 * @template T - 응답 데이터의 타입
 * @param {string} url - 요청을 보낼 API 경로
 * @param {P} body - 수정할 데이터
 * @param {AxiosRequestConfig} [config] - 추가적인 Axios 요청 설정
 * @returns {Promise<T>} API 응답 데이터
 */
export const patchAxiosFunc = async <P = unknown, T = unknown>(
    url: string,
    body: P,
    config?: AxiosRequestConfig,
): Promise<T> => {
    const { data } = await client.patch<T>(url, body, config);
    return data;
};

/**
 * DELETE 요청을 수행하는 공통 함수입니다.
 * 
 * @template T - 응답 데이터의 타입
 * @param {string} url - 요청을 보낼 API 경로
 * @param {AxiosRequestConfig} [config] - 추가적인 Axios 요청 설정
 * @returns {Promise<T>} API 응답 데이터
 */
export const deleteAxiosFunc = async <T = unknown>(
    url: string,
    config?: AxiosRequestConfig,
): Promise<T> => {
    const { data } = await client.delete<T>(url, config);
    return data;
};