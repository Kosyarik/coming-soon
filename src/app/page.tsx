import IlaLogo from "@/components/IlaLogo";
import IlaLogoM from "@/components/IlaLogoM";

export default function Home() {
  return (
    <main className="font-ilaSans min-h-screen bg-[#00AEEF] flex items-center justify-center px-6 py-16 ">
      <div className="max-w-[754px] w-full">
        {/* Logo */}
        <div className="mb-1 opacity-0 animate-fade-in-up hidden xl:block">
          <IlaLogo />
        </div>
        <div className="mb-1 opacity-0 animate-fade-in-up xl:hidden block">
          <IlaLogoM />
        </div>

        <h1 className="font-bold text-[33px]   xl:text-[40px] leading-[100%] tracking-[-0.03em] uppercase text-white opacity-0 animate-fade-in-up delay-100">
          Important System Migration at ILA
        </h1>

        <div className="flex flex-col gap-6 mt-6 text-[20px]  leading-[32px] tracking-[-0.02em] text-white">
          <p className=" opacity-0 animate-fade-in-up delay-200">
            To provide you with even better service and an optimized user experience, we are currently migrating our IT system.
          </p>

          <div className="opacity-0 animate-fade-in-up delay-300">
            <p className="">Offline Period: Starting Thursday, February 26, at 12:00 PM.</p>
            <p className="">Our new website will go live on Monday, March 2.</p>
          </div>

          <p className=" opacity-0 animate-fade-in-up delay-400">
            We are upgrading our platform to enhance the overall user experience and provide a more advanced Member Page with improved
            functionality. We sincerely apologize for any inconvenience caused and appreciate your patience as we work to improve our
            digital services.
          </p>

          <p className="opacity-0 animate-fade-in-up delay-500 font-bold">
            For urgent inquiries during this time, please contact us at &nbsp;
            <a href="mailto:info@ila.lu" className="underline hover:opacity-80 transition-opacity">
              info@ila.lu
            </a>
            &nbsp; or for membership-related questions at &nbsp;
            <a href="mailto:membership@ila.lu" className="underline hover:opacity-80 transition-opacity">
              membership@ila.lu
            </a>{" "}
            &nbsp; or call &nbsp;
            <a href="tel:+352205044" className="underline hover:opacity-80 transition-opacity">
              +352 20 50 44
            </a>
          </p>
        </div>
        {/* Intro */}
      </div>
    </main>
  );
}
