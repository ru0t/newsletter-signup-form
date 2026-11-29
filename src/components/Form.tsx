import { useState } from "react";
import iconSuccess from "../assets/images/icon-success.svg";

type FormProps = {
  isSubmitted: boolean;
  setIsSubmitted: React.Dispatch<React.SetStateAction<boolean>>;
  email: string;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
};

const Form = ({ isSubmitted, setIsSubmitted, email, setEmail }: FormProps) => {
  const [isValidEmail, setIsValidEmail] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value);
  }

  function validateEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsValidEmail(validateEmail(email));
    setIsSubmitted(true);
  }

  return (
    <>
      <div>
        <h1 className="text-5xl mb-8 font-bold">Stay updated!</h1>
        <p className="mb-6">
          Join 60,000+ product managers receiving monthly updates on:
        </p>
        <div className="features flex flex-col gap-2 mb-6">
          <div className="feature flex items-center gap-3">
            <img src={iconSuccess} alt="" className="w-5" />
            <p>Product discovery and building what matters</p>
          </div>
          <div className="feature flex items-center gap-3">
            <img src={iconSuccess} alt="" className="w-5" />
            <p>Measuring to ensure updates are a success</p>
          </div>
          <div className="feature flex items-center gap-3">
            <img src={iconSuccess} alt="" className="w-5" />
            <p>And much more!</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <div className="flex flex-col mb-6">
            <label
              htmlFor="email"
              className="text-[14px] font-bold mb-2 flex justify-between"
            >
              Email address
              {!isValidEmail && isSubmitted && (
                <span className="text-red-600">Valid email required</span>
              )}
            </label>
            <input
              type="email"
              value={email}
              className={`border px-3 py-3 rounded text-[#949494] focus:border-black focus:outline-none ${!isValidEmail && isSubmitted && "border-red-600 bg-red-100 text-red-400"}`}
              onChange={handleChange}
              placeholder="email@gmail.com"
            />
          </div>
          <button className="w-full text-white text-[14px] py-4 rounded-md">
            Subscribe to monthly newsletter
          </button>
        </form>
      </div>
    </>
  );
};

export default Form;
