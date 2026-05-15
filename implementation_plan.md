# 📚 리뷰북 프로젝트: Supabase 연동 및 Context API 리팩토링 계획서

본 계획서는 기존의 로컬 상태 관리 방식을 Supabase 데이터베이스와 연동된 글로벌 상태 관리(Context API) 방식으로 전환하기 위한 단계를 정의합니다.

## 1. 데이터베이스 구축 (SQL 적용)
- `supabase_setup.sql` 파일을 사용하여 Supabase SQL Editor에서 `books` 테이블을 생성합니다.
- UUID 기반 PK, 날짜 필드, 제약 조건(rating 0~5, status 3종)을 설정합니다.
- 익명 사용자의 CRUD를 허용하는 RLS 정책을 활성화합니다.

## 2. 글로벌 상태 관리 도입 (Context API)
- `lib/books-context.tsx` 파일을 생성하여 앱 전체에서 공유될 책 목록 상태를 정의합니다.
- `BooksProvider`를 구현하여 `books`, `isLoading` 상태와 CRUD 함수들을 제공합니다.

## 3. App 레이아웃 적용
- `app/layout.tsx`에서 `BooksProvider`로 `{children}`을 감싸 앱 전체에서 데이터에 접근할 수 있도록 합니다.

## 4. 커스텀 훅(`useBooks`) 리팩토링
- 현재 각 컴포넌트에서 개별적으로 Supabase를 호출하던 `use-books.ts` 훅이 `BooksContext`를 사용하도록 수정합니다.
- 이를 통해 중복 API 호출을 방지하고 상태 동기화를 보장합니다.

## 5. 기존 컴포넌트 연동 확인
- `app/page.tsx` 및 하위 뷰 컴포넌트(`DashboardView`, `BooksView` 등)들이 바뀐 훅을 통해 정상적으로 데이터를 읽고 쓰는지 확인합니다.

---

## 🛠 상세 구현 로드맵

### Step 1: `lib/books-context.tsx` 구현
- Context 객체 생성
- Supabase 기반 Fetch/Add/Update/Delete 로직 이동
- Provider 컴포넌트 구현

### Step 2: `app/layout.tsx` 수정
- `BooksProvider` 임포트 및 적용

### Step 3: `hooks/use-books.ts` 수정
- `useContext(BooksContext)`를 반환하도록 간소화

### Step 4: 테스트 및 검증
- 책 추가/수정/삭제 기능이 실제 DB와 연동되는지 확인
