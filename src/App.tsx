import desktopImage from "./assets/images/illustration-sign-up-desktop.svg";
import mobileImage from "./assets/images/illustration-sign-up-mobile.svg";
import tabletImage from "./assets/images/illustration-sign-up-tablet.svg";
import Form from "./components/Form";
import Modal from "./components/Modal";
import { SignupProvider, useSignupContext } from "./SignupContext";

const SignupPage = () => {
  const { isSubmitted } = useSignupContext();
  return (
    <>
      {isSubmitted && <Modal />}
      {!isSubmitted && (
        <main className="my-auto flex min-h-screen w-full max-w-150 flex-col bg-white md:min-h-0 md:w-[calc(100%-3rem)] md:rounded-4xl md:overflow-hidden lg:w-[calc(100%-3rem)] lg:max-w-232 lg:flex-row lg:items-center lg:gap-16 lg:overflow-visible lg:py-6 lg:pr-6 lg:pl-16">
          <Form />
          <picture className="order-1 w-full lg:order-2 lg:w-100 lg:shrink-0">
            <source media="(max-width: 639px)" srcSet={mobileImage} />
            <source media="(max-width: 1023px)" srcSet={tabletImage} />
            <img
              src={desktopImage}
              alt="Colorful illustration of newsletter analytics on a computer"
              className="block h-auto w-full lg:h-148.25 lg:w-100"
            />
          </picture>
        </main>
      )}
    </>
  );
};

const App = () => (
  <SignupProvider>
    <SignupPage />
  </SignupProvider>
);

export default App;
