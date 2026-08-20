import { deleteAxiosFunc, getAxiosFunc, patchAxiosFunc, postAxiosFunc } from "@/api/axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

/**
 * 할 일 목록 조회에 필요한 매개변수 인터페이스입니다.
 */
interface UseItemsParams {
    tenantId: string;
    page?: number;
    pageSize?: number;
}

/**
 * 할 일 목록 항목의 요약 정보 인터페이스입니다.
 */
export interface Items {
    id: number;
    name: string;
    isCompleted: boolean;
}

/**
 * 할 일 목록을 조회하는 React Query 커스텀 훅입니다.
 * 
 * @param {UseItemsParams} params - 조회 쿼리 매개변수 (tenantId, page, pageSize)
 * @returns React Query 조회 객체 (data: Items[] | undefined)
 */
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

/**
 * 특정 할 일 상세 정보 조회에 필요한 매개변수 인터페이스입니다.
 */
interface UseItemDetailParams {
    tenantId: string;
    itemId: number;
}

/**
 * 특정 할 일의 상세 정보를 조회하는 React Query 커스텀 훅입니다.
 * 
 * @param {UseItemDetailParams} params - 상세 조회 매개변수 (tenantId, itemId)
 * @returns React Query 조회 객체 (data: Item | undefined)
 */
export const useGetItemDetail = ({ tenantId, itemId }: UseItemDetailParams) => {
    return useQuery({
        queryKey: ["GET_ITEM_DETAIL", itemId],
        queryFn: () =>
            getAxiosFunc<UseItemDetailParams, Item>(`items/${itemId}`, { tenantId, itemId, })
    })
}

/**
 * 할 일 등록 요청 바디 인터페이스입니다.
 */
interface CreateItemRequest {
    name: string;
}

/**
 * 할 일 상세 정보 및 생성/수정 완료 시 반환되는 객체 인터페이스입니다.
 */
export interface Item {
    id: number;
    tenantId: string;
    name: string;
    memo: string;
    imageUrl: string;
    isCompleted: boolean;
}

/**
 * 새 할 일을 생성하는 React Query Mutation 커스텀 훅입니다.
 * 등록 성공 시 'GET_ITEMS' 쿼리를 캐시 무효화하여 목록을 새로고침합니다.
 * 
 * @returns React Query Mutation 객체
 */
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

/**
 * 할 일 수정 요청 바디 인터페이스입니다. (선택적 필드)
 */
interface UpdateItemRequest {
    name?: string;
    memo?: string;
    imageUrl?: string;
    isCompleted?: boolean;
}

/**
 * 할 일 수정 mutation에 전달될 변수 인터페이스입니다.
 */
interface UpdateItemVariables {
    itemId: number;
    data: UpdateItemRequest;
}

/**
 * 기존 할 일을 수정하는 React Query Mutation 커스텀 훅입니다.
 * 수정 성공 시 'GET_ITEMS' 쿼리를 캐시 무효화하여 최신 상태를 반영합니다.
 * 
 * @returns React Query Mutation 객체
 */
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

/**
 * 할 일 삭제 완료 시 반환되는 응답 인터페이스입니다.
 */
interface DeleteItemResponse {
    message: string;
}

/**
 * 특정 할 일을 삭제하는 React Query Mutation 커스텀 훅입니다.
 * 삭제 성공 시 'GET_ITEMS' 쿼리를 캐시 무효화하여 목록을 갱신합니다.
 * 
 * @returns React Query Mutation 객체
 */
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