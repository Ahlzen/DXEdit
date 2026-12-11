import { createContext, useContext } from 'react';

type HelpContextValue = {
  openHelpItem: (
    helpItemId: string|null|undefined,
    isContextSensitive?: boolean
    ) => void;
};

export const HelpContext = createContext<HelpContextValue|null>(null);

export function useHelp() {
  const help = useContext(HelpContext);
  if (!help) {
    throw new Error('useHelp(): no HelpContext.Provider');
  }
  return help;
}
