import { useState } from "react";
import pageImg from "./assets/images/illustration-sign-up-desktop.svg";
import Form from "./components/Form";
import Modal from "./components/Modal";

const App = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  return (
    <>
      {isSubmitted && <Modal email={email} setIsSubmitted={setIsSubmitted} />}
      {!isSubmitted && (
        <div className="container flex w-[65vw] bg-white justify-between pl-15 pr-5 py-5 items-center rounded-4xl gap-15">
          <Form
            isSubmitted={isSubmitted}
            setIsSubmitted={setIsSubmitted}
            email={email}
            setEmail={setEmail}
          />
          <img src={pageImg} alt="illustration of a sign up" />
        </div>
      )}
    </>
  );
};

export default App;
