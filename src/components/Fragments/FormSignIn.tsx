import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import Button from '../Elements/Button';
import CheckBox from '../Elements/CheckBox';
import LabeledInput from '../Elements/LabeledInput';

interface FormSignInProps {
  onSubmit: (email: string, password: string) => void | Promise<void>;
}

interface SignInValues {
  email: string;
  password: string;
  status: boolean;
}

const SignInSchema = Yup.object().shape({
  email: Yup.string().email('Email tidak valid').required('Email wajib diisi'),
  password: Yup.string().required('Password wajib diisi'),
});

export default function FormSignIn({ onSubmit }: FormSignInProps) {
  return (
    <div className="mt-12">
      <Formik<SignInValues>
        initialValues={{
          email: '',
          password: '',
          status: false,
        }}
        validationSchema={SignInSchema}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            await onSubmit(values.email, values.password);
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-4">
            <div>
              <Field name="email">
                {({ field }: { field: Record<string, unknown> }) => (
                  <LabeledInput
                    {...field}
                    label="Email Address"
                    id="email"
                    type="email"
                    placeholder="hello@example.com"
                  />
                )}
              </Field>
              <ErrorMessage
                name="email"
                component="p"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            <div>
              <Field name="password">
                {({ field }: { field: Record<string, unknown> }) => (
                  <LabeledInput
                    {...field}
                    label="Password"
                    type="password"
                    placeholder="************"
                    id="password"
                  />
                )}
              </Field>
              <ErrorMessage
                name="password"
                component="p"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            <div className="flex items-center">
              <Field name="status">
                {({
                  field,
                }: {
                  field: {
                    name: string;
                    value: boolean;
                    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
                    onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
                  };
                }) => (
                  <CheckBox
                    name={field.name}
                    id="status"
                    type="checkbox"
                    checked={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    label="Keep me signed in"
                  />
                )}
              </Field>
            </div>

            <Button type="submit">
              {isSubmitting ? 'Loading...' : 'Login'}
            </Button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
