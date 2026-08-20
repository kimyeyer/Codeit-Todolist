import { postAxiosFunc } from "@/api/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

/**
 * 이미지 등록 요청에 필요한 매개변수 인터페이스입니다.
 */
interface CreateImagesRequest {
    image: File;
}

/**
 * 이미지 업로드 성공 시 반환되는 객체 인터페이스입니다.
 */
interface Images {
    url: string
}

/**
 * 이미지를 서버에 업로드하는 React Query Mutation 커스텀 훅입니다.
 * 
 * @returns React Query Mutation 객체
 */
export const usePostImages = () => {
    return useMutation({
        mutationFn: (data: FormData) =>
            postAxiosFunc<FormData, Images>(`images/upload`, data)
    })
}

