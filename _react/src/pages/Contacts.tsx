import { useState, useRef, useMemo, useCallback, type FC, type ElementType, type ChangeEvent, type FormEvent } from 'react'
import * as yup from 'yup'
import '../assets/styles/contacts.scss'
import { mountForShopify } from './mount'
import { useInlineStyles } from '../hooks/inline-styles'
import InfoLayout from '../layouts/InfoLayout'

interface FeedbackPayload {
    name: string
    email: string
    phone: string
    body: string
}

interface FeedbackField {
    label: string
    component: string
    type?: string
    autoComplete?: string
    placeholder?: string
    rows?: string
    value: string
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
    error: string | null
}

const feedbackSchema = yup.object<Record<keyof FeedbackPayload, typeof yup>>({
    name: yup.string(),
    email: yup.string().test('identifier', 'Fill in e-mail or phone field', function (value) {
        const { phone } = this.parent
        if (!phone) return !!value
        return true
    }).email('Email not valid'),
    phone: yup.string().test('identifier', 'Fill in e-mail or phone field', function (value) {
        const { email } = this.parent
        if (!email) return !!value
        return true
    }).test('phone', 'Phone number not valid', (value?: string) => value ? /\+[0-9\-]*/.test(value) : true),
    body: yup.string().required('Fill in the field')
}).required()

const defaultErrors: Record<keyof FeedbackPayload, string | null> = { name: null, email: null, phone: null, body: null }

const contactItems: Record<string, { label: string; value: string }[]> = {
    'E-mails': [
        { label: 'General Questions', value: 'info@screenmate.co' },
        { label: 'Partnership, Dealership, Wholesale Inquiries', value: 'info@screenmate.co' },
    ]
}

const Contacts: FC = () => {
    const { isMobile } = useInlineStyles()

    const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null

    const contacted = params?.get('contact_posted') === 'true' || false

    const [data, setData] = useState<FeedbackPayload>({ name: '', email: '', phone: '', body: '' })
    const [errors, setErrors] = useState<Record<keyof FeedbackPayload, string | null>>(defaultErrors)

    const formRef = useRef<HTMLFormElement>(null)

    const fields: Record<keyof FeedbackPayload, FeedbackField> = useMemo(() => Object.entries({
        name: { label: 'Name', component: 'input', type: 'text', autoComplete: 'name', placeholder: 'Enter your name' },
        email: { label: 'Email', component: 'input', type: 'email', autoComplete: 'email', placeholder: 'johnsmith@mail.com' },
        phone: { label: 'Phone number', component: 'input', type: 'tel', autoComplete: 'tel', placeholder: '+1' },
        body: { label: 'Comment', component: 'textarea', placeholder: 'Comment', rows: '10' },
    }).reduce((acc, [param, field]) => ({
        ...acc,
        [param]: ({
            ...field,
            value: data[param as keyof FeedbackPayload],
            onChange: (e: ChangeEvent<HTMLInputElement>) => setData(prev => ({ ...prev, [param]: e.target.value })),
            error: errors[param as keyof FeedbackPayload]
        })
    }), {} as Record<keyof FeedbackPayload, FeedbackField>), [data, errors])

    const validateForm = useCallback(async (formData: FeedbackPayload) => {
        try {
            await feedbackSchema.validate(formData, { abortEarly: false })
            return true
        } catch (e: any) {
            const validationErrors = { ...defaultErrors }
            e.inner.forEach((error: any) => {
                validationErrors[error.params.path as keyof FeedbackPayload] = error.message
            })
            setErrors(validationErrors)
            return false
        }
    }, [])

    const onSubmit = useCallback(async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setErrors(defaultErrors)
        const formValid = await validateForm(data)
        if (formValid) {
            formRef.current?.submit()
        }
    }, [data, validateForm])

    return (
        <InfoLayout className="contacts">
            <div className="contacts__wrap container">
                <div className="contacts__info">
                    <div className="contacts__info-top">
                        <h2 className={`contacts__title ${!isMobile ? 'animate animate-big' : ''}`}>Contact us</h2>
                        <div className="contacts__info-notes">
                            <div className="animate animate-small">
                                Our <a href="/faq">FAQ</a> section provides answers to all frequently asked questions. 
                                If your inquiry is not listed there, please don't hesitate to contact our Support team.
                            </div>
                            <div className="contacts__info-notes-highlighted animate animate-small">
                                Support is available Monday to Friday. Messages sent on weekends will be answered on the next business day.
                            </div>
                            <div className="animate animate-small">We will also be glad to receive your feedback and any ideas.</div>
                        </div>
                    </div>
                    {Object.entries(contactItems).map(([key, items]) => (
                        <div className="contacts__info-item" key={key}>
                            <div className="contacts__info-item-title animate animate-small">{key}:</div>
                            <div className="contacts__info-item-texts">
                                {items.map(({ label, value }, index) => (
                                    <div className="contacts__info-item-text animate animate-small" key={`${key}-${index}`}>
                                        <span>{label}</span>
                                        <a href={`mailto:${value}`}>{value}</a>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
                <form
                    ref={formRef}
                    className="contacts__form animate animate-big"
                    method="POST"
                    action="/contact#ContactForm"
                    onSubmit={onSubmit}
                >
                    <input type="hidden" name="form_type" value="contact" />
                    <input type="hidden" name="utf8" value="✓" />
                    {contacted ? (
                        <div className="contacts__success">
                            Thanks for contacting us.<br />
                            We will get back to you as soon as possible!
                        </div>
                    ) : (<>
                        <div className="contacts__fields">
                            {Object.entries(fields).map(([param, { label, component, error, ...field }]) => {
                                const Component = component as ElementType
                                return (
                                    <div className="contacts__field" data-param={param} key={param}>
                                        <label className="contacts__field-label" htmlFor={`ContactForm-${param}`}>{label}</label>
                                        <Component
                                            id={`ContactForm-${param}`}
                                            className={`contacts__field-${component}`}
                                            name={`contact[${param}]`}
                                            {...field}
                                            {...(error ? {
                                                'aria-invalid': 'true',
                                                'aria-describedby': `ContactForm-${param}-error`
                                            } : {})}
                                        />
                                        {error && (
                                            <small className="contacts__field-error" id={`ContactForm-${param}-error`}>
                                                <span className="form__message">{error}</span>
                                            </small>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                        <button type="submit" className="contacts__button">Send</button>
                    </>)}
                </form>
            </div>
        </InfoLayout>
    )
}

mountForShopify('react-contacts-root', Contacts)

export default Contacts
