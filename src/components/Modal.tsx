import iconSuccess from "../assets/images/icon-success.svg";

type ModalProps = {
  email: string;
  setIsSubmitted: React.Dispatch<React.SetStateAction<boolean>>;
};

const Modal = ({ email, setIsSubmitted }: ModalProps) => {
  return (
    <>
      <div className="container flex flex-col bg-white w-[27vw] px-10 py-10 gap-6 rounded-4xl">
        <img src={iconSuccess} alt="" className="w-10" />
        <h1 className="text-4xl font-bold">Thanks for subscribing!</h1>
        <p className="text-[14px]">
          A confirmation email has been sent to{" "}
          <span className="font-bold">{email}</span>. Please open it and click
          the button inside to confirm your subscription.
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="text-white py-3 text-[14px] rounded-md"
        >
          Dismiss message
        </button>
      </div>
    </>
  );
};

export default Modal;
