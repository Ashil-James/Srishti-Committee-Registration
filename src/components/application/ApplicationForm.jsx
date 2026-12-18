import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { applicationSchema } from '../../schemas/applicationSchema';
import {
  clearApplicationError,
  loadFormOptions,
  selectApplicationState,
  submitApplication,
} from '../../features/applications/applicationSlice';
import { selectSiteConfig } from '../../features/site/siteSlice';
import Button from '../common/Button';
import LoadingSpinner from '../common/LoadingSpinner';
import FormInput from './FormInput';
import FormSelect from './FormSelect';
import ExperienceSelector from './ExperienceSelector';

export default function ApplicationForm({ committee }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const siteConfig = useSelector(selectSiteConfig);
  const {
    submitting,
    error: submitError,
    departments,
    semesters,
    optionsLoading,
    optionsInitialized,
    optionsError,
  } = useSelector(selectApplicationState);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(applicationSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      department: '',
      semester: '',
      phoneNumber: '',
      email: '',
      previousExperience: undefined,
    },
  });

  const [department, semester, hasExperience] = useWatch({
    control,
    name: ['department', 'semester', 'previousExperience'],
  });

  useEffect(() => {
    dispatch(clearApplicationError());
  }, [committee.id, dispatch]);

  if ((optionsLoading || !optionsInitialized) && (!departments.length || !semesters.length)) {
    return <LoadingSpinner label="Loading application form options..." />;
  }

  if (optionsError && (!departments.length || !semesters.length)) {
    return (
      <div role="alert" className="flex flex-col items-start justify-between gap-4 rounded-md border border-red-500/30 bg-red-950/40 p-6 text-sm text-red-300 sm:flex-row sm:items-center">
        <span>{optionsError}</span>
        <Button variant="secondary" size="sm" onClick={() => dispatch(loadFormOptions())}>
          Retry
        </Button>
      </div>
    );
  }

  if (!departments.length || !semesters.length) {
    return (
      <div role="alert" className="flex flex-col items-start justify-between gap-4 rounded-md border border-red-500/30 bg-red-950/40 p-6 text-sm text-red-300 sm:flex-row sm:items-center">
        <span>Application options (departments or semesters) are not available in the database.</span>
        <Button variant="secondary" size="sm" onClick={() => dispatch(loadFormOptions())}>
          Retry
        </Button>
      </div>
    );
  }

  const onSubmit = async (validatedData) => {
    const payload = {
      fullName: validatedData.fullName,
      department: validatedData.department,
      semester: validatedData.semester,
      phoneNumber: validatedData.phoneNumber,
      email: validatedData.email,
      previousExperience: validatedData.previousExperience,
      ...(validatedData.previousExperience && {
        experienceDescription: validatedData.experienceDescription,
      }),
      committeeId: committee.id,
      submittedAt: new Date().toISOString(),
    };

    try {
      await dispatch(submitApplication({ payload })).unwrap();
      navigate('/success', { replace: true });
    } catch (errMessage) {
      toast.error(errMessage || 'Could not submit your application. Please try again.');
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-lg font-bold tracking-tight">Your details</h2>
        <span className="text-xs text-[#A0A2AC]">All fields required</span>
      </div>

      <FormInput
        id="fullName"
        label="Full name"
        required
        placeholder="Your full name"
        autoComplete="name"
        disabled={submitting}
        error={errors.fullName?.message}
        {...register('fullName')}
      />

      <div className="grid gap-5 sm:grid-cols-[minmax(0,2fr)_minmax(180px,1fr)]">
        <FormSelect
          id="department"
          label="Department"
          placeholder="Select department"
          options={departments}
          value={department}
          disabled={submitting}
          error={errors.department?.message}
          {...register('department')}
        />
        <FormSelect
          id="semester"
          label="Semester"
          placeholder="Select semester"
          options={semesters}
          value={semester}
          disabled={submitting}
          error={errors.semester?.message}
          {...register('semester')}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormInput
          id="phoneNumber"
          label="Phone number"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          required
          placeholder="10-digit mobile number"
          autoComplete="tel-national"
          disabled={submitting}
          error={errors.phoneNumber?.message}
          {...register('phoneNumber')}
        />

        <FormInput
          id="email"
          label="Email address"
          type="email"
          required
          placeholder={siteConfig?.emailPlaceholder || 'Enter your email address'}
          autoComplete="email"
          disabled={submitting}
          error={errors.email?.message}
          {...register('email')}
        />
      </div>

      <Controller
        name="previousExperience"
        control={control}
        render={({ field }) => (
          <ExperienceSelector
            field={field}
            disabled={submitting}
            error={errors.previousExperience?.message}
          />
        )}
      />

      {hasExperience && (
        <div className="space-y-2">
          <label htmlFor="experienceDescription" className="block text-sm font-medium">
            What did you do at Srishti?
          </label>
          <textarea
            id="experienceDescription"
            rows={2}
            required
            disabled={submitting}
            placeholder="Briefly describe your role and what you worked on."
            aria-invalid={Boolean(errors.experienceDescription)}
            aria-describedby={errors.experienceDescription ? 'experienceDescription-error' : undefined}
            className="field-control block w-full resize-y rounded-md border border-[#393B41] bg-[#151619] px-3.5 py-3 text-sm text-white transition-colors placeholder:text-[#A0A2AC] hover:border-white/35 focus:border-[#FF7135] focus:outline-none disabled:opacity-50 aria-invalid:border-red-400"
            {...register('experienceDescription', { shouldUnregister: true })}
          />
          {errors.experienceDescription && (
            <p id="experienceDescription-error" role="alert" className="text-xs text-red-300">
              {errors.experienceDescription.message}
            </p>
          )}
        </div>
      )}

      {submitError && (
        <div role="alert" className="flex items-start gap-3 rounded-md border border-red-500/35 bg-red-950/40 p-4 text-sm text-red-300">
          <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
          {submitError}
        </div>
      )}

      <div className="flex justify-end border-t border-[#303136] pt-5">
        <Button
          type="submit"
          size="lg"
          loading={submitting}
          disabled={submitting}
          className="w-full sm:w-auto"
        >
          {submitting ? 'Submitting...' : 'Submit application'}
          {!submitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </Button>
      </div>
    </form>
  );
}
