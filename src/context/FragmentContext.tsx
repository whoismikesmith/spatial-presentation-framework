import { createContext } from 'react';

interface FragmentContextType {
  currentFragment: number;
  totalFragments: number;
  currentSlideIndex: number;
}

export const FragmentContext = createContext<FragmentContextType>({
  currentFragment: -1,
  totalFragments: 0,
  currentSlideIndex: 0,
});
