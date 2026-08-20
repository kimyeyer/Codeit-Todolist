'use client'
import Button from "@/app/components/common/Button";
import CheckListDetail from "@/app/components/common/CheckListDetail";
import UploadButton from "@/app/components/common/UploadButton";
import { usePostImages } from "@/hooks/image";
import { Item, useDeleteItem, useGetItemDetail, useUpdateItem } from "@/hooks/item";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";

const tenantId = process.env.NEXT_PUBLIC_TENANT_ID || '';

export default function ItemPage() {
    const { itemId } = useParams<{ itemId: string }>();
    const router = useRouter();
    const { mutateAsync: postImages } = usePostImages();
    const { mutateAsync: updateItem } = useUpdateItem();
    const { mutateAsync: deleteItemm } = useDeleteItem();
    const { data } = useGetItemDetail({ tenantId, itemId: Number(itemId) });
    const { register, handleSubmit, reset, formState, setValue, watch } = useForm<Item>();
    useEffect(() => {
        if (data) {
            reset(data);
        }
    }, [data, reset]);

    const { ref: nameRef, ...nameProps } = register("name");
    const { ref: isCompletedRef, ...isCompletedProps } = register("isCompleted");
    const onSubmit: SubmitHandler<Item> = async (data) => {
        try {
            const { name, memo, imageUrl, isCompleted, id } = data
            await updateItem({ itemId: id, data: { name, memo, imageUrl, isCompleted } });
            alert("수정완료!!")
            router.push('/')
        }
        catch (e) {
            alert('error!!')
        }
    }
    const onDelete = async (e: React.MouseEvent) => {
        e.preventDefault();
        try {
            if (!itemId) return;
            await deleteItemm(Number(itemId));
            alert("삭제완료!!")
            router.push('/')
        }
        catch (e) {
            alert('error!!')
        }
    }
    return (
        <form className="pt-[60px]" onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-4 justify-center gap-4 px-[6px] lg:mx-auto mt-6">
                <CheckListDetail
                    isChecked={watch("isCompleted")}
                    textRef={nameRef}
                    textProps={nameProps}
                    checkboxRef={isCompletedRef}
                    checkboxProps={isCompletedProps}
                />
            </div>
            {/* 이미지, 메모영역 */}
            <section className="w-full flex flex-col lg:flex-row gap-6 mt-6">
                {/* 이미지 영역 */}
                <div className="relative flex justify-center border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50 h-[311px] w-full lg:w-[384px] lg:shrink-0" >
                    {watch('imageUrl')
                        ? <img src={watch("imageUrl")} alt="" />
                        : <img width={64} height={64} alt="/images/image.svg" src="/images/image.svg" />
                    }
                    <div className="absolute right-4 bottom-4">
                        <UploadButton mode={watch('imageUrl') ? 'edit' : 'add'} onEventChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;

                            const engRegex = /^[a-zA-Z0-9_.-\s]+$/;
                            if (!engRegex.test(file.name)) {
                                alert("파일 이름은 영문만 허용됩니다.");
                                e.target.value = "";
                                return;
                            }

                            const maxSize = 5 * 1024 * 1024;
                            if (file.size > maxSize) {
                                alert('이미지 용량은 5MB를 초과할 수 없습니다.');
                                e.target.value = "";
                                return;
                            }
                            const formData = new FormData();
                            formData.append('image', file);
                            const image = await postImages(formData)
                            setValue("imageUrl", image.url);
                        }} />
                    </div>
                </div>
                {/* 메모 영역 */}
                <div className="bg-[url('/images/memo.svg')] bg-no-repeat bg-center bg-cover rounded-2xl flex-1 flex flex-col items-center h-[311px] w-full lg:flex-1">
                    <label
                        htmlFor="memo"
                        className="block pt-5 text-center text-base font-extrabold text-amber-800"
                    >
                        Memo
                    </label>
                    <textarea
                        id="memo"
                        {...register("memo")}
                        className="mt-2 resize-none bg-transparent text-center outline-none w-full h-full"
                    >
                    </textarea>
                </div>
            </section>

            <section className="flex justify-end items-center gap-4 mt-6">
                <Button variant="primary" text="수정 완료" icon="check" type="submit" />
                <Button variant="danger" text="삭제하기" icon="delete" onClick={(e) => onDelete(e)} />
            </section>
        </form>
    )
}
