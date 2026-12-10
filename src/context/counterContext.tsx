/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';

interface CounterContextType {
  count: number;
  setCount: Dispatch<SetStateAction<number>>;
}

export const CounterContext = createContext<CounterContextType | null>(null);

export const CounterContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [count, setCount] = useState(0);

  return (
    <CounterContext.Provider value={{ count, setCount }}>
      {children}
    </CounterContext.Provider>
  );
};

export function useCounter() {
  const context = useContext(CounterContext);

  if (!context) {
    throw new Error('Panggil lewat provider');
  }

  return context;
}
