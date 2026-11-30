import iconSuccess from "../assets/images/icon-success.svg";
import { useSignupContext } from "../SignupContext";

const Modal = () => {
  const { email, setEmail, setIsSubmitted } = useSignupContext();
  return (
    <div className="my-auto flex min-h-screen w-full max-w-126 flex-col gap-6 bg-white px-6 pt-[18vh] pb-10 sm:min-h-0 sm:w-[calc(100%-3rem)] sm:rounded-4xl sm:px-16 sm:py-16">
      <img src={iconSuccess} alt="" className="w-16" />
      <h1 className="text-[40px] leading-tight font-bold">
        Thanks for subscribing!
      </h1>
      <p className="text-[16px]">
        A confirmation email has been sent to{" "}
        <span className="font-bold">{email}</span>. Please open it and click the
        button inside to confirm your subscription.
      </p>
      <button
        onClick={() => {
          setIsSubmitted(false);
          setEmail("");
        }}
        className="mt-auto rounded-md py-4 text-[14px] text-white sm:mt-0"
      >
        Dismiss message
      </button>
    </div>
  );
};

export default Modal;
