import { deleteAxiosFunc, getAxiosFunc, patchAxiosFunc, postAxiosFunc } from "@/api/axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

/* 항목 목록 조회 */
interface UseItemsParams {
    tenantId: string;
    page?: number;
    pageSize?: number;
}
export interface Items {
    id: number;
    name: string;
    isCompleted: boolean;
}
export const useGetItems = ({ tenantId, page = 1, pageSize = 10 }: UseItemsParams) => {
    return useQuery({
        queryKey: ["GET_ITEMS", page, pageSize],
        queryFn: () =>
            getAxiosFunc<UseItemsParams, Items[]>(`items`, {
                tenantId,
                page,
                pageSize
            })
    })
}

/* 항목 상세 조회 */
interface UseItemDetailParams {
    tenantId: string;
    itemId: number;
}
export const useGetItemDetail = ({ tenantId, itemId }: UseItemDetailParams) => {
    return useQuery({
        queryKey: ["GET_ITEM_DETAIL", itemId],
        queryFn: () =>
            getAxiosFunc<UseItemDetailParams, Item>(`items/${itemId}`, { tenantId, itemId, })
    })
}

/* 항목 등록 */
interface CreateItemRequest {
    name: string;
}
export interface Item {
    id: number;
    tenantId: string;
    name: string;
    memo: string;
    imageUrl: string;
    isCompleted: boolean;
}
export const usePostItem = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: CreateItemRequest) =>
            postAxiosFunc<CreateItemRequest, Item>(`items`, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["GET_ITEMS"] });
        }

    })
}

/* 항목 수정 */
interface UpdateItemRequest {
    name?: string;
    memo?: string;
    imageUrl?: string;
    isCompleted?: boolean;
}
interface UpdateItemVariables {
    itemId: number;
    data: UpdateItemRequest;
}

export const useUpdateItem = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ itemId, data }: UpdateItemVariables) =>
            patchAxiosFunc<UpdateItemRequest, Item>(`items/${itemId}`, data,),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["GET_ITEMS"],
            });
        },
    });
};

/* 항목 삭제 */
interface DeleteItemResponse {
    message: string;
}

export const useDeleteItem = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (itemId: number) =>
            deleteAxiosFunc<DeleteItemResponse>(`items/${itemId}`),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["GET_ITEMS"],
            });
        },
    });
};