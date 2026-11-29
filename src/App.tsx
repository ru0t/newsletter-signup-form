import { useState } from "react";
import pageImg from "./assets/images/illustration-sign-up-desktop.svg";
import Form from "./components/Form";

const App = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  return (
    <div className="container flex w-[65vw] bg-white justify-between pl-15 pr-5 py-5 items-center rounded-4xl gap-15">
      <Form isSubmitted={isSubmitted} setIsSubmitted={setIsSubmitted} />
      <img src={pageImg} alt="illustration of a sign up" />
    </div>
  );
};

export default App;

// <!-- Sign-up form end -->

// <!-- Success message start -->

// Thanks for subscribing!

// A confirmation email has been sent to ash@loremcompany.com.
// Please open it and click the button inside to confirm your subscription.

// Dismiss message

// <!-- Success message end -->
