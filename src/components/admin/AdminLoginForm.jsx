import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { adminLoginSchema } from '../../schemas/adminLoginSchema';
import Button from '../common/Button';
import FormInput from '../application/FormInput';

export default function AdminLoginForm({ loading, error, onSubmitCredentials }) {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(adminLoginSchema),
    mode: 'onTouched',
    defaultValues: {
      username: '',
      password: '',
    },
  });

  return (
    <section className="mx-auto w-full max-w-[424px] px-6 py-12 sm:py-20">
      <h1 className="home-heading section-title">Admin sign in</h1>
      <p className="mt-3 text-sm leading-6 text-[#B9BAC1]">Review applications and manage recruitment.</p>
      <form
        onSubmit={handleSubmit(onSubmitCredentials)}
        noValidate
        className="mt-6 space-y-5"
      >
        <FormInput
          id="admin-username"
          label="Username or email"
          required
          placeholder="Enter your username or email"
          autoComplete="username"
          disabled={loading}
          error={errors.username?.message}
          {...register('username')}
        />

        <div className="space-y-2">
          <label
            htmlFor="admin-password"
            className="flex items-center justify-between text-sm font-medium text-[#F6F6F4]"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="admin-password"
              type={showPassword ? 'text' : 'password'}
              required
              placeholder="Enter your password"
              autoComplete="current-password"
              disabled={loading}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'admin-password-error' : undefined}
              className={`field-control h-11 w-full rounded-md border bg-[#151619] pl-3.5 pr-11 text-sm text-[#F6F6F4] placeholder:text-[#A0A2AC] transition-[border-color,box-shadow] duration-150 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${
                errors.password
                  ? 'border-red-400/70 focus:border-red-400'
                  : 'border-[#393B41] hover:border-white/35 focus:border-[#FF7135]'
              }`}
              {...register('password')}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md text-[#A0A2AC] transition-colors hover:bg-white/[0.06] hover:text-[#F6F6F4]"
            >
              {showPassword ? (
                <EyeOff size={16} aria-hidden="true" />
              ) : (
                <Eye size={16} aria-hidden="true" />
              )}
            </button>
          </div>
          {errors.password && (
            <p
              id="admin-password-error"
              role="alert"
              className="text-xs font-medium text-red-300"
            >
              {errors.password.message}
            </p>
          )}
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-md border border-red-500/35 bg-red-950/40 p-3.5 text-sm text-red-300"
          >
            <AlertCircle size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          loading={loading}
          disabled={loading}
          className="w-full"
        >
          {loading ? 'Signing in...' : 'Sign in'}
          {!loading && <ArrowRight size={17} aria-hidden="true" /> }
        </Button>
      </form>
    </section>
  );
}
