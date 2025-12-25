import React, { useState, useReducer, useContext, createContext, ReactNode } from 'react';

// Providerコンポーネントの型を定義
interface StatusProviderProps {
  children: ReactNode;
}
// API送信ステータスの型
type Status = 'idle' | 'loading' | 'success' | 'error';

// 状態管理用の型
type State = {
  status: Status;
  error: string | null;
};

// アクションの型
type Action =
    | { type: 'REQUEST' }
    | { type: 'SUCCESS' }
    | { type: 'ERROR'; error: string };

// Reducer関数
const statusReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'REQUEST':
      return { status: 'loading', error: null };
    case 'SUCCESS':
      return { status: 'success', error: null };
    case 'ERROR':
      return { status: 'error', error: action.error };
    default:
      return state;
  }
};

// Contextの作成
const StatusContext = createContext<{ state: State; dispatch: React.Dispatch<Action> } | undefined>(undefined);

// カスタムフックでContextの利用を簡略化
const useStatus = () => {
  const context = useContext(StatusContext);
  if (!context) {
    throw new Error('useStatus must be used within a StatusProvider');
  }
  return context;
};

// Providerコンポーネント
const StatusProvider: React.FC<StatusProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(statusReducer, { status: 'idle', error: null });
  return (
      <StatusContext.Provider value={{ state, dispatch }}>
        {children}
      </StatusContext.Provider>
  );
};

// フォームコンポーネント
const MyForm: React.FC = () => {
  const [inputData, setInputData] = useState<string>('');
  const { state, dispatch } = useStatus();

  /*const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: 'REQUEST' });

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: inputData }),
      });

      if (!response.ok) {
        throw new Error('サーバーエラーが発生しました');
      }

      dispatch({ type: 'SUCCESS' });
      setInputData(''); // フォームをリセット
    } catch (error) {
      dispatch({ type: 'ERROR', error: (error as Error).message });
    }
  };*/

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: 'REQUEST' });

    try {
      // ダミーAPI: 1秒後に成功応答を返す
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // ダミーの成功応答（通常のAPIリクエストなら、fetchを使う）
      const response = { ok: true };

      if (!response.ok) {
        throw new Error('サーバーエラーが発生しました');
      }

      dispatch({ type: 'SUCCESS' });
      setInputData(''); // フォームをリセット
    } catch (error) {
      dispatch({ type: 'ERROR', error: (error as Error).message });
    }
  };

  return (
      <form onSubmit={handleSubmit}>
        <input
            type="text"
            value={inputData}
            onChange={(e) => setInputData(e.target.value)}
            placeholder="入力してください"
        />
        <button type="submit" disabled={state.status === 'loading'}>
          送信
        </button>
        {state.status === 'loading' && <p>送信中...</p>}
        {state.status === 'error' && <p style={{ color: 'red' }}>エラー: {state.error}</p>}
        {state.status === 'success' && <p style={{ color: 'green' }}>送信成功！</p>}
      </form>
  );
};

// メインアプリ
const App: React.FC = () => {
  return (
      <StatusProvider>
        <div>
          <h1>React + TypeScript Form Example</h1>
          <MyForm />
        </div>
      </StatusProvider>
  );
};

export default App;