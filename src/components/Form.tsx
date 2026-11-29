import { useState } from "react";
import iconSuccess from "../assets/images/icon-success.svg";

const Form = () => {
  const [email, setEmail] = useState("email@company.com");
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
        <div className="flex flex-col mb-6">
          <label htmlFor="email" className="text-[14px] font-bold mb-2">
            Email address
          </label>
          <input
            type="email"
            value={email}
            className="border px-3 py-3 rounded"
          />
        </div>
        <button className="w-full text-white text-[14px] py-4 rounded-md">
          Subscribe to monthly newsletter
        </button>
      </div>
    </>
  );
};

export default Form;

// <!-- Sign-up form start -->

//

// Join 60,000+ product managers receiving monthly updates on:

// Product discovery and building what matters
// Measuring to ensure updates are a success
//

// Email address
// email@company.com

// Subscribe to monthly newsletter
