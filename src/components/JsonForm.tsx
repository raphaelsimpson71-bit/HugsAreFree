'use client'

import { useState } from 'react'

export interface FormField {
  name: string
  label: string
  type: string
  required?: boolean
  placeholder?: string
  options?: string[]
}

export interface FormSchema {
  title: string
  submitLabel: string
  fields: FormField[]
}

interface JsonFormProps {
  schema: FormSchema
  onSubmit: (data: Record<string, string>) => Promise<{ success: boolean; error?: string }>
  className?: string
  buttonClassName?: string
}

export default function JsonForm({ schema, onSubmit, className = '', buttonClassName = '' }: JsonFormProps) {
  const [values, setValues] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [serverError, setServerError] = useState('')

  function validate(): boolean {
    const newErrors: Record<string, string> = {}
    for (const field of schema.fields) {
      if (field.required && !values[field.name]?.trim()) {
        newErrors[field.name] = `${field.label} is required`
      }
      if (field.type === 'email' && values[field.name]) {
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values[field.name])
        if (!emailOk) newErrors[field.name] = 'Enter a valid email address'
      }
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setStatus('loading')
    setServerError('')
    const result = await onSubmit(values)
    if (result.success) {
      setStatus('success')
      setValues({})
    } else {
      setStatus('error')
      setServerError(result.error ?? 'Something went wrong. Please try again.')
    }
  }

  const inputClass =
    'w-full border-2 border-brand-black bg-white px-4 py-3 rounded font-medium focus:outline-none focus:border-brand-pink transition-colors'

  return (
    <form onSubmit={handleSubmit} className={`flex flex-col gap-4 ${className}`} noValidate>
      {schema.fields.map((field) => (
        <div key={field.name} className="flex flex-col gap-1">
          <label htmlFor={field.name} className="font-bold text-sm uppercase tracking-wide">
            {field.label}
            {field.required && <span className="text-brand-pink ml-1">*</span>}
          </label>

          {field.type === 'textarea' ? (
            <textarea
              id={field.name}
              name={field.name}
              value={values[field.name] ?? ''}
              onChange={(e) => setValues({ ...values, [field.name]: e.target.value })}
              placeholder={field.placeholder}
              rows={4}
              className={inputClass}
            />
          ) : (
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              value={values[field.name] ?? ''}
              onChange={(e) => setValues({ ...values, [field.name]: e.target.value })}
              placeholder={field.placeholder}
              className={inputClass}
            />
          )}

          {errors[field.name] && (
            <p className="text-red-600 text-sm font-medium">{errors[field.name]}</p>
          )}
        </div>
      ))}

      {serverError && (
        <p className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded font-medium">
          {serverError}
        </p>
      )}

      {status === 'success' ? (
        <p className="bg-green-100 border border-green-500 text-green-800 px-4 py-3 rounded font-bold text-center">
          Thank you! Your submission was received.
        </p>
      ) : (
        <button
          type="submit"
          disabled={status === 'loading'}
          className={`font-black uppercase tracking-widest py-3 px-8 rounded transition-opacity disabled:opacity-60 cursor-pointer ${buttonClassName}`}
        >
          {status === 'loading' ? 'Sending...' : schema.submitLabel}
        </button>
      )}
    </form>
  )
}
