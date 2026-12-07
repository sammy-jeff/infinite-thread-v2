'use client'
import { login } from '@/app/actions';
import FloatingLabelInput from '@/components/auth_components/FloatingInput';
import { OnBoardingContext } from '@/contexts/OnboardingContext';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { ChangeEvent, FormEvent, useContext, useState } from 'react';

const Login2 = () => {
  const context = useContext(OnBoardingContext);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const searchParams = useSearchParams();
  const router = useRouter();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    context?.setLoginData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    await login(context?.loginData as any)
      .then((res) => {
        if (res?.error) {
          setError(res?.error as string);
        } else {
          const redirectTo = searchParams.get('redirectTo') || '/home';
          router.push(redirectTo);
        }
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="flex justify-center h-full w-full">
      <div className="w-[90%] flex flex-col items-center">
        <form className="flex-1 h-full flex flex-col" onSubmit={handleSubmit}>
          <h1 className="text-[#e7e9ea] text-[clamp(23px,3vw,31px)] font-bold text-start">
            Enter your password
          </h1>
          <div className="flex-1">
            {error && (
              <p className="text-[clamp(12px,2vw,14px)] text-destructive font-semibold">
                {error}
              </p>
            )}
            <FloatingLabelInput
              val={context?.loginData?.email}
              name="email"
              label="Email Address"
              className="opacity-20"
              onChange={handleChange}
              value={context?.loginData.email}
              disabled
            />
            <FloatingLabelInput
              type="password"
              name="password"
              val={context?.loginData.password}
              label="Password"
              className=""
              onChange={handleChange}
              required
            />
          </div>
          <button
            className={`auth_button text-[#0f1419] font-bold bg-[#fff] ${
              (!context?.loginData?.password || loading) && 'bg-gray-400 opacity-15'
            } bg-white py-[8px] flex items-center justify-center gap-x-3 w-full `}
            disabled={!context?.loginData?.password || loading}
          >
            {loading ? 'Processing..' : 'Log in'}
          </button>
        </form>
        <p className="flex-[0.2] text-[#71767b] mt-3">
          Don&apos;t have an account?{' '}
          <Link href={`/sign-up`} className="text-[#116466] font-bold">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login2;
