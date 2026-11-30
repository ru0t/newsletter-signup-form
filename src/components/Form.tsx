import { useState } from "react";
import iconSuccess from "../assets/images/icon-success.svg";
import { useSignupContext } from "../SignupContext";

const Form = () => {
  const { email, setEmail, setIsSubmitted } = useSignupContext();
  const [isValidEmail, setIsValidEmail] = useState(false);
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value);
    setIsValidEmail(validateEmail(e.target.value));
  }

  function validateEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setHasAttemptedSubmit(true);
    const isEmailValid = validateEmail(email);
    setIsValidEmail(isEmailValid);

    if (!isEmailValid) {
      return;
    }

    setIsSubmitted(true);
  }

  const showEmailError = hasAttemptedSubmit && !isValidEmail;

  return (
    <div className="order-2 w-full p-6 md:p-8 lg:order-1 lg:w-94 lg:shrink-0 lg:p-0">
      <h1 className="mb-6 text-[40px] leading-tight font-bold lg:mb-8 lg:text-[56px]">
        Stay updated!
      </h1>
      <p className="mb-6">
        Join 60,000+ product managers receiving monthly updates on:
      </p>
      <div className="features mb-10 flex flex-col gap-2">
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
        <div className="mb-6 flex flex-col">
          <label
            htmlFor="email"
            className="mb-2 flex justify-between text-[14px] font-bold"
          >
            Email address
            {showEmailError && (
              <span id="email-error" className="text-(--primary-red)">
                Valid email required
              </span>
            )}
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            aria-invalid={showEmailError}
            aria-describedby={showEmailError ? "email-error" : undefined}
            className={`w-full rounded border px-3 py-4 text-[#949494] focus:border-black focus:outline-none ${showEmailError ? "email-input-error" : ""}`}
            onChange={handleChange}
            placeholder="email@gmail.com"
          />
        </div>
        <button className="w-full rounded-md py-4 text-[14px] text-white">
          Subscribe to monthly newsletter
        </button>
      </form>
    </div>
  );
};

export default Form;
