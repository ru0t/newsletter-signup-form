import { createContext, useContext, useState } from "react";
import type { ReactNode, Dispatch, SetStateAction } from "react";

type SignupContextValue = {
  email: string;
  setEmail: Dispatch<SetStateAction<string>>;
  isSubmitted: boolean;
  setIsSubmitted: Dispatch<SetStateAction<boolean>>;
};

const SignupContext = createContext<SignupContextValue | undefined>(undefined);

export const SignupProvider = ({ children }: { children: ReactNode }) => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <SignupContext.Provider
      value={{ email, setEmail, isSubmitted, setIsSubmitted }}
    >
      {children}
    </SignupContext.Provider>
  );
};

export const useSignupContext = () => {
  const context = useContext(SignupContext);

  if (!context) {
    throw new Error("useSignupContext must be used within SignupProvider");
  }

  return context;
};
