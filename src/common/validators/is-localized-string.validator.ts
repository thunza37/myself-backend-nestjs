import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator';

/**
 * Validates a localized `{ th, en }` value WITHOUT requiring it to be an
 * instance of a DTO class.
 *
 * This is important for multipart/form-data requests: the field arrives as a
 * JSON string and is parsed into a *plain object* by the `@ParseJson()`
 * transform. `@ValidateNested()` + `@Type()` would reject that plain object
 * with `unknownValue` (it only validates real class instances), which is what
 * silently broke saving `title` / `description`. This validator works on the
 * plain object directly.
 */
export function IsLocalizedString(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isLocalizedString',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: unknown) {
          if (value === null || typeof value !== 'object' || Array.isArray(value)) {
            return false;
          }
          const v = value as Record<string, unknown>;
          const okTh = v.th === undefined || typeof v.th === 'string';
          const okEn = v.en === undefined || typeof v.en === 'string';
          return okTh && okEn;
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} must be a localized object like { th: string, en: string }`;
        },
      },
    });
  };
}
