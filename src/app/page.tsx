"use client"

import { useState } from "react";
import Button from "@/app/components/common/Button";
import CheckList from "@/app/components/common/CheckList";
import SearchBar from "@/app/components/common/SearchBar";
import { Item, Items, useGetItems, usePostItem, useUpdateItem } from "@/hooks/item";
import Link from "next/link";

const tenantId = process.env.NEXT_PUBLIC_TENANT_ID || '';
export default function Home() {
  const [search, setSearch] = useState<string>('');

  const { data = [], isLoading } = useGetItems({ tenantId });
  const { mutate: postItem } = usePostItem();
  const { mutate: updateItem } = useUpdateItem();

  const todoList = data?.filter((item) => !item.isCompleted);
  const doneList = data?.filter((item) => item.isCompleted);
  // Func
  const onSearch = (text: string) => {
    setSearch(text);
  }
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!search || !search.trim()) return;
    postItem(
      {
        name: search.trim(),
      },
      {
        onSuccess: () => {
          setSearch("");
        },
      },
    )
  }
  const onCheckTodo = (item: Items) => {
    if (!item.isCompleted) {
      updateItem({
        itemId: item.id,
        data: {
          isCompleted: true,
        },
      })
    } else {
      updateItem({
        itemId: item.id,
        data: {
          isCompleted: false,
        },
      })
    }
  }

  // UI 스타일
  const containerStyle = "flex flex-col flex-1 gap-[14px]";
  const boxStyle = "flex flex-col items-center justify-center gap-6";
  const descStyle = "text-[16px] text-slate-400 font-bold text-center whitespace-pre-line"
  const listStyle = "flex flex-col gap-4"
  return (
    <main className="pt-[60px]">
      <form
        className="flex flex-4 justify-center gap-4 px-[6px] lg:mx-auto"
        onSubmit={handleSubmit}
      >
        <SearchBar onSearch={onSearch} text={search} />
        <Button
          variant={`${todoList.length > 0 ? 'primary' : 'secondary'}`}
          icon="plus"
          text="추가하기"
          type="submit"
        />
      </form>
      <div className="flex flex-col lg:flex-row gap-6 pt-10 px-[6px] lg:mx-auto">
        {/* todo 영역 */}
        <div className={containerStyle}>
          <img src="/images/todo.svg" alt="todo-title" width={100} height={36} />
          {todoList.length == 0 ? (
            <div className={boxStyle}>
              <img src="/images/empty-todo-sm.svg" alt="empty-img" className="block md:hidden" />
              <img src="/images/empty-todo-lg.svg" alt="empty-img" className="hidden md:block" />
              <p className={descStyle}>{`할 일이 없어요.\nTODO를 새롭게 추가해주세요!`}</p>
            </div>
          ) : (
            <div className={listStyle}>
              {todoList.map((item) => (
                <Link href={`/items/${item.id}`} key={item.id}>
                  <CheckList
                    text={item.name}
                    isChecked={false}
                    checkboxProps={{
                      onChange: () => onCheckTodo(item)
                    }}
                  />
                </Link>
              ))}
            </div>
          )}
        </div>
        {/* done 영역 */}
        <div className={containerStyle}>
          <img src="/images/done.svg" alt="done-title" width={100} height={36} />
          {doneList.length == 0 ? (
            <div className={boxStyle}>
              <img src="/images/empty-done-sm.svg" alt="empty-img" className="block md:hidden" />
              <img src="/images/empty-done-lg.svg" alt="empty-img" className="hidden md:block" />
              <p className={descStyle}>{`아직 다 한일이 없어요.\n해야 할 일을 체크해보세요!`}</p>
            </div>
          ) : (
            <div className={listStyle}>
              {doneList.map((item) => (
                <Link href={`/items/${item.id}`} key={item.id}>
                  <CheckList
                    text={item.name}
                    isChecked={true}
                    checkboxProps={{
                      onChange: () => onCheckTodo(item)
                    }}
                  />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
