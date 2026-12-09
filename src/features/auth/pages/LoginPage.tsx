import doctorLoginImg from "@/assets/doctor-login.jpg";
import { LoginForm } from "@/features/auth/components/LoginForm";

export function LoginPage() {
  return (
    <main className="min-h-screen w-full bg-[var(--brand-background)]">
      <div className="flex min-h-screen w-full flex-col lg:flex-row">
        {/* Left Medical Doctor Image Panel */}
        <section
          aria-label="Doctor Qure clinical visual"
          className="relative h-56 w-full shrink-0 overflow-hidden bg-[var(--brand-section)] sm:h-72 lg:h-auto lg:min-h-screen lg:w-[48%]"
        >
          <img
            src={doctorLoginImg}
            alt="Doctor in white lab coat holding a red stethoscope"
            className="h-full w-full object-cover object-center"
          />
        </section>

        {/* Right White Authentication Panel */}
        <section className="relative z-10 -mt-6 flex flex-1 items-center justify-center rounded-t-[28px] bg-white px-6 py-10 sm:px-10 lg:mt-0 lg:-ml-7 lg:rounded-t-none lg:rounded-l-[28px] lg:px-16 lg:py-12">
          <div className="w-full max-w-[400px]">
            <LoginForm />
          </div>
        </section>
      </div>
    </main>
  );
}
