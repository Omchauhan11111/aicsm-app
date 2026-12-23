import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import Button from './Button.jsx';
import Icon from './Icon.jsx';

const FAILED = 'Your enquiry could not be sent. Please try again, or call 0744-2392007.';

function messageFor(input, field) {
  if (input.validity.valid && input.value.trim() === '' && field.required) return 'This field is required';
  if (input.validity.valid) return '';
  if (input.validity.valueMissing) return 'This field is required';
  return field.hint ?? input.validationMessage;
}

export default function EnquiryForm({ fields, endpoint, thanks }) {
  const form = useRef(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle' });

  // Fills a field from the page address, for example /contact?course=Diploma+in+Yoga
  const [params] = useSearchParams();
  useEffect(() => {
    for (const [name, value] of params) {
      const field = fields.find((item) => item.name === name);
      if (field) form.current.elements[name].value = value.slice(0, field.maxLength);
    }
  }, [params, fields]);

  const showErrors = (found) => {
    setErrors(found);
    const first = fields.find(({ name }) => found[name]);
    if (first) form.current.elements[first.name].focus();
  };

  async function submit(event) {
    event.preventDefault();
    if (status.state === 'sending') return;

    const found = {};
    for (const field of fields) {
      const message = messageFor(form.current.elements[field.name], field);
      if (message) found[field.name] = message;
    }
    setStatus({ state: 'idle' });
    showErrors(found);
    if (Object.keys(found).length) return;

    setStatus({ state: 'sending' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form.current))),
      });
      const body = await response.json();
      if (response.status === 201) {
        form.current.reset();
        setStatus({ state: 'sent', message: `${thanks} Reference number: ${body.reference}` });
      } else {
        showErrors(body.errors ?? {});
        setStatus({ state: 'failed', message: body.message ?? FAILED });
      }
    } catch {
      setStatus({ state: 'failed', message: FAILED });
    }
  }

  const clearError = ({ target }) => errors[target.name] && setErrors({ ...errors, [target.name]: '' });

  return (
    <form ref={form} onSubmit={submit} onInput={clearError} noValidate className="bg-surface border border-border rounded-lg p-lg sm:p-xl lg:p-2xl flex flex-col gap-xl">
      <p className="font-body text-body-sm text-on-surface-muted">Fields marked <span className="text-error">*</span> are required.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
        {fields.map(({ name, label, options, multiline, hint, ...input }) => {
          const props = {
            id: name,
            name,
            className: 'field',
            'aria-invalid': Boolean(errors[name]),
            'aria-describedby': errors[name] ? `${name}-error` : undefined,
            ...input,
          };
          return (
            <div key={name} className={`flex flex-col gap-xs ${multiline ? 'md:col-span-2' : ''}`}>
              <label htmlFor={name} className="font-label text-label-md">
                {label} {input.required && <span className="text-error" aria-hidden="true">*</span>}
              </label>
              {options && (
                <select {...props} defaultValue="">
                  <option value="">{input.placeholder}</option>
                  {options.map((option) => <option key={option}>{option}</option>)}
                </select>
              )}
              {multiline && <textarea rows={4} {...props} />}
              {!options && !multiline && <input type="text" {...props} />}
              {errors[name] && <p id={`${name}-error`} className="font-body text-body-sm text-error">{errors[name]}</p>}
            </div>
          );
        })}
      </div>

      <div role="status">
        {status.message && (
          <p className={`rounded-md p-md border flex items-start gap-sm font-body text-body-md ${status.state === 'sent' ? 'border-tertiary text-tertiary' : 'border-error text-error'}`}>
            <Icon name={status.state === 'sent' ? 'check_circle' : 'error'} />
            {status.message}
          </p>
        )}
      </div>

      <Button type="submit" disabled={status.state === 'sending'} className="self-start">
        {status.state === 'sending' ? 'Sending...' : 'Submit Enquiry'}
      </Button>
    </form>
  );
}
