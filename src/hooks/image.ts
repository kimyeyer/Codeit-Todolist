import { postAxiosFunc } from "@/api/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

/* 이미지 업로드 */
interface CreateImagesRequest {
    image: File;
}
interface Images {
    url: string
}
export const usePostImages = () => {
    return useMutation({
        mutationFn: (data: FormData) =>
            postAxiosFunc<FormData, Images>(`images/upload`, data)
    })
}

