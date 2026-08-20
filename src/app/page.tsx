"use client"

import { useState } from "react";
import Button from "@/app/components/common/Button";
import CheckList from "@/app/components/common/CheckList";
import SearchBar from "@/app/components/common/SearchBar";
import { Item, Items, useGetItems, usePostItem, useUpdateItem } from "@/hooks/item";
import Link from "next/link";
import { catchError } from "next/error";

const tenantId = process.env.NEXT_PUBLIC_TENANT_ID || '';

/**
 * 애플리케이션의 메인(홈) 페이지 컴포넌트입니다.
 * 할 일 등록 기능과 TO-DO / DONE 리스트를 반응형 레이아웃으로 렌더링합니다.
 */
export default function Home() {
  // 새 할 일 입력값
  const [search, setSearch] = useState<string>('');

  // 할 일 목록 조회 및 생성/수정용 React Query 커스텀 훅 호출
  const { data = [], isLoading } = useGetItems({ tenantId });
  const { mutateAsync: postItem } = usePostItem();
  const { mutateAsync: updateItem } = useUpdateItem();

  // 전체 데이터에서 완료 여부(isCompleted)를 기준으로 할 일(todoList)과 완료(doneList) 배열로 분류
  const todoList = data?.filter((item) => !item.isCompleted);
  const doneList = data?.filter((item) => item.isCompleted);

  /* Func */

  /**
   * SearchBar 컴포넌트의 입력값 변화를 감지하여 search 상태를 동기화하는 이벤트 핸들러입니다.
   * @param {string} text - 검색어 또는 할 일 입력 텍스트
   */
  const onSearch = (text: string) => {
    setSearch(text);
  }

  /**
   * 폼 전송(Submit) 시 새로운 할 일 아이템을 등록하는 핸들러입니다.
   * @param {React.FormEvent<HTMLFormElement>} e - 폼 전송 이벤트 객체
   */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      if (!search || !search.trim()) return;
      await postItem({ name: search.trim() });
      setSearch("");
    } catch (e) {
      alert('error!!')
    }
  }

  /**
   * 목록 내 아이템의 체크박스를 클릭했을 때 완료 여부를 토글하여 업데이트 요청을 보내는 핸들러입니다.
   * @param {Items} item - 대상 할 일 아이템 객체
   */
  const onCheckTodo = (item: Items) => {
    updateItem({
      itemId: item.id,
      data: {
        isCompleted: !item.isCompleted,
      },
    });
  };

  // UI 스타일 클래스 목록
  const containerStyle = "flex flex-col flex-1 gap-[14px]";
  const boxStyle = "flex flex-col items-center justify-center gap-6";
  const descStyle = "text-[16px] text-slate-400 font-bold text-center whitespace-pre-line"
  const listStyle = "flex flex-col gap-4"
  return (
    <main className="">
      <form
        className="flex flex-4 justify-center gap-4 px-[6px] lg:mx-auto pt-6"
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
      <div className="flex flex-col lg:flex-row gap-6 pt-10 px-[6px] lg:mx-auto w-full max-w-[1200px]">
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
