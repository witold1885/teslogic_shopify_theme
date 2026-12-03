import { useState, useMemo, useCallback, type FC, type ElementType, type ChangeEvent } from 'react'
import type { FeedbackPayload } from '../types/subscribe'
import * as yup from 'yup'
import '../assets/styles/contacts.scss'
import { mountForShopify } from './mount'
// import { useAppDispatch, useAppSelector } from '../redux/hooks'
// import { fetchSubscribe } from '../redux/selectors/subscribe'
// import { useDynamicSlice } from '../hooks/dynamic-slice'
import InfoLayout from '../layouts/InfoLayout'

interface FeedbackField {
    label: string
    component: string
    type?: string
    autoComplete?: string
    placeholder?: string
    pattern?: string
    rows?: string
    required?: boolean
    value: string
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
    error: string | null
}

const feedbackSchema = yup.object<Record<keyof FeedbackPayload, typeof yup>>({
    name: yup.string(),
    email: yup.string().email('Email not valid').required('Fill in the field'),
    phone: yup.string(),
    body: yup.string().required('Fill in the field')
}).required()

const contactItems: Record<string, { label: string; value: string }[]> = {
    'E-mails': [
        { label: 'General Questions', value: 'info@screenmate.co' },
        { label: 'Partnership, Dealership, Wholesale Inquiries', value: 'info@screenmate.co' },
    ]
}

const Contacts: FC = () => {
    const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null

    const contacted = params?.get('contact_posted') === 'true' || false
    // const dispatch = useAppDispatch()

    // const { contactUs, resetError } = useDynamicSlice('subscribe', () => import('../redux/slices/subscribe'))

    const [data, setData] = useState<FeedbackPayload>({ name: '', email: '', phone: '', body: '' })
    const defaultErrors: Record<keyof FeedbackPayload, string | null> = { name: null, email: null, phone: null, body: null }
    const [errors, setErrors] = useState<Record<keyof FeedbackPayload, string | null>>(defaultErrors)

    // const { contacted } = useAppSelector(fetchSubscribe)

    const fields: Record<keyof FeedbackPayload, FeedbackField> = useMemo(() => Object.entries({
        name: { label: 'Name', component: 'input', type: 'text', autoComplete: 'name', placeholder: 'Enter your name' },
        email: { label: 'Email', component: 'input', type: 'email', autoComplete: 'email', placeholder: 'johnsmith@mail.com', required: true },
        phone: { label: 'Phone number', component: 'input', type: 'tel', autoComplete: 'tel', placeholder: '+1', pattern: '+[0-9\-]*' },
        body: { label: 'Comment', component: 'textarea', placeholder: 'Comment', rows: '10', required: true },
    }).reduce((acc, [param, field]) => ({
        ...acc,
        [param]: ({
            ...field,
            value: data[param as keyof FeedbackPayload],
            onChange: (e: ChangeEvent<HTMLInputElement>) => setData(prev => ({ ...prev, [param]: e.target.value })),
            error: errors[param as keyof FeedbackPayload]
        })
    }), {} as Record<keyof FeedbackPayload, FeedbackField>), [data, errors])

    // const validateForm = useCallback(async (formData: FeedbackPayload) => {
    //     try {
    //         await feedbackSchema.validate(formData, { abortEarly: false })
    //         return true
    //     } catch (e: any) {
    //         console.log({ e })
    //         setErrors({
    //             ...errors,
    //             ...e.inner.reduce((acc: any, error: any) => ({ ...acc, [error.params.path]: error.message }), {})
    //         })
    //         return false
    //     }
    // }, [errors])

    // const onSubmit = useCallback(async () => {
    //     dispatch(resetError())
    //     setErrors(defaultErrors)
    //     const formValid = await validateForm(data)
    //     if (formValid === true) {
    //         dispatch(contactUs({ form_type: 'contact', contact: data }))
    //     }
    // }, [data, validateForm, dispatch, resetError, contactUs])

    return (
        <InfoLayout className="contacts container">
            <div className="contacts__wrap">
                <div className="contacts__info">
                    <div className="contacts__info-top">
                        <h2 className="contacts__title">Contact us</h2>
                        <div className="contacts__info-notes">
                            <div>
                                Our <a href="/faq">FAQ</a> section provides answers to all frequently asked questions. 
                                If your inquiry is not listed there, please don't hesitate to contact our Support team.
                            </div>
                            <div className="contacts__info-notes-highlighted">
                                Support is available Monday to Friday. Messages sent on weekends will be answered on the next business day.
                            </div>
                            <div>We will also be glad to receive your feedback and any ideas.</div>
                        </div>
                    </div>
                    {Object.entries(contactItems).map(([key, items]) => (
                        <div className="contacts__info-item" key={key}>
                            <div className="contacts__info-item-title">{key}:</div>
                            <div className="contacts__info-item-texts">
                                {items.map(({ label, value }, index) => (
                                    <div className="contacts__info-item-text" key={`${key}-${index}`}>
                                        <span>{label}</span>
                                        <a href={`mailto:${value}`}>{value}</a>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
                {/* <div className="contacts__form"> */}
                <form
                    className="contacts__form"
                    method="POST"
                    action="/contact#ContactForm"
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
                            {Object.entries(fields).map(([param, { label, component, required, error, ...field }]) => {
                                const Component = component as ElementType
                                return (
                                    <div className="contacts__field" data-param={param} key={param}>
                                        <label className="contacts__field-label" htmlFor={`ContactForm-${param}`}>{label}</label>
                                        <Component
                                            id={`ContactForm-${param}`}
                                            className={`contacts__field-${component}`}
                                            name={`contact[${param}]`}
                                            {...field}
                                            {...(required ? { required, 'aria-required': 'true' } : {})}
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
                {/* </div> */}
            </div>
        </InfoLayout>
    )
}

mountForShopify('react-contacts-root', Contacts)

export default Contacts
