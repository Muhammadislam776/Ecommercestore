'use client';

import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { FormInput, FormLabel } from '@/components/ui/form';
import type { CheckoutFormValues } from '@/lib/checkout';

type ShippingFormProps = {
  register: UseFormRegister<CheckoutFormValues>;
  errors: FieldErrors<CheckoutFormValues>;
};

function ErrorText({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return <p className="text-xs font-medium text-rose-500">{message}</p>;
}

export function ShippingForm({ register, errors }: ShippingFormProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2 sm:col-span-2">
        <FormLabel required>Recipient name</FormLabel>
        <FormInput {...register('shippingName')} error={Boolean(errors.shippingName)} placeholder="Avery Johnson" />
        <ErrorText message={errors.shippingName?.message} />
      </div>

      <div className="space-y-2 sm:col-span-2">
        <FormLabel required>Address line 1</FormLabel>
        <FormInput {...register('addressLine1')} error={Boolean(errors.addressLine1)} placeholder="123 Market Street" />
        <ErrorText message={errors.addressLine1?.message} />
      </div>

      <div className="space-y-2 sm:col-span-2">
        <FormLabel>Address line 2</FormLabel>
        <FormInput {...register('addressLine2')} placeholder="Apartment, suite, unit" />
      </div>

      <div className="space-y-2">
        <FormLabel required>City</FormLabel>
        <FormInput {...register('city')} error={Boolean(errors.city)} placeholder="San Francisco" />
        <ErrorText message={errors.city?.message} />
      </div>

      <div className="space-y-2">
        <FormLabel required>State / region</FormLabel>
        <FormInput {...register('state')} error={Boolean(errors.state)} placeholder="California" />
        <ErrorText message={errors.state?.message} />
      </div>

      <div className="space-y-2">
        <FormLabel required>Postal code</FormLabel>
        <FormInput {...register('postalCode')} error={Boolean(errors.postalCode)} placeholder="94105" />
        <ErrorText message={errors.postalCode?.message} />
      </div>

      <div className="space-y-2">
        <FormLabel required>Country</FormLabel>
        <FormInput {...register('country')} error={Boolean(errors.country)} placeholder="United States" />
        <ErrorText message={errors.country?.message} />
      </div>
    </div>
  );
}
