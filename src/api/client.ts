import axios from "axios";

const client = axios.create({
    baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api/${process.env.NEXT_PUBLIC_TENANT_ID}`,
});

export default client;