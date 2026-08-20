# Codeit Todolist
Next.js와 React Hook Form, React Query를 기반으로 구현한 할 일 목록을 관리하는 To Do 서비스

---

## 기술 스택
- **Framework**: Next.js 16 (App Router)
- **Library**: React 19, React Hook Form, @tanstack/react-query, Axios
- **Styling**: Tailwind CSS
- **Language**: TypeScript

---

## 주요 기능
- **할 일 목록**: 추가하기, 목록 조회, 할 일 체크(완료 토글)
- **할 일 상세 페이지**:
  - 할 일 제목 수정
  - 메모 기능 (Memo)
  - 이미지 업로드 기능 (`UploadButton`)
    - 파일 용량 제한 (5MB 이하)
    - 파일 이름 영문 제한 (영문/숫자/공백/일부 특수문자만 허용)
  - 할 일 정보 수정 완료 및 삭제 기능
- **이벤트 전파 제어**: 리스트 내 체크박스 클릭 시 상세페이지 이동 방지 (`stopPropagation` 적용)

---

## 🚀 시작하기

### 1. 의존성 패키지 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```

