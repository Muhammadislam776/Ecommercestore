'use client';

import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { FormInput, FormLabel } from '@/components/ui/form';
import type { CheckoutFormValues } from '@/lib/checkout';

type CustomerInformationFormProps = {
  register: UseFormRegister<CheckoutFormValues>;
  errors: FieldErrors<CheckoutFormValues>;
};

function ErrorText({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return <p className="text-xs font-medium text-rose-500">{message}</p>;
}

export function CustomerInformationForm({ register, errors }: CustomerInformationFormProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2 sm:col-span-2">
        <FormLabel required>Full name</FormLabel>
        <FormInput {...register('customerName')} error={Boolean(errors.customerName)} placeholder="Avery Johnson" />
        <ErrorText message={errors.customerName?.message} />
      </div>

      <div className="space-y-2">
        <FormLabel required>Email</FormLabel>
        <FormInput {...register('email')} type="email" error={Boolean(errors.email)} placeholder="avery@example.com" />
        <ErrorText message={errors.email?.message} />
      </div>

      <div className="space-y-2">
        <FormLabel required>Phone</FormLabel>
        <FormInput {...register('phone')} error={Boolean(errors.phone)} placeholder="(555) 123-4567" />
        <ErrorText message={errors.phone?.message} />
      </div>
    </div>
  );
}
