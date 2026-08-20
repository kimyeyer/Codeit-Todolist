import axios from "axios";

/**
 * 백엔드 API와의 통신을 위한 기본 Axios 인스턴스입니다.
 * 환경 변수에서 API URL과 Tenant ID를 읽어와 baseURL을 설정합니다.
 */
const client = axios.create({
    baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api/${process.env.NEXT_PUBLIC_TENANT_ID}`,
});

export default client;