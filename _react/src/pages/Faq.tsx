import { useMemo, useState, type FC } from 'react'
import '../assets/styles/faq.scss'
import { mountForShopify } from './mount'
import { useAppSelector } from '../redux/hooks'
import { fetchContent } from '../redux/selectors/content'
import { useInlineStyles } from '../hooks/inline-styles'
import InfoLayout from '../layouts/InfoLayout'
import Icon from '../components/Common/Icon'

interface FaqItem {
    title: string
    content: string
}

interface FaqSection {
    title: string
    icon: string
    items?: FaqItem[]
}

const chevron = (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 12L16 20L24 12" stroke="black" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

const FaqQuestion: FC<FaqItem> = ({ title: question, content: answer }) => (
    <div className="faq__chapter-question animate animate-small">
        <div className="faq__chapter-question-text">
            <span className="faq__chapter-question-badge">Q:</span>
            <span>{question}</span>
        </div>
        <div className="faq__chapter-question-answer">
            <span className="faq__chapter-question-badge">A:</span>
            <span dangerouslySetInnerHTML={{ __html: answer }} />
        </div>
    </div>
)

const Faq: FC = () => {
    const { isMobile } = useInlineStyles()

    const { custom_title, custom_data } = useAppSelector(fetchContent)

    const theme = useMemo(() => custom_data?.theme || 'light', [custom_data])

    const [openedChapterIndices, setOpenedChapterIndices] = useState<number[]>([])

    const toggleChapter = (index: number) => {
        setOpenedChapterIndices(prev => !prev.includes(index) ? [ ...prev, index ] : prev.filter(i => i !== index))
    }

    return (
        <InfoLayout className={`faq ${theme}`} theme={theme}>
            <div className="faq__wrap">
                <div
                    className={`faq__title ${!isMobile ? 'animate animate-big' : ''}`}
                    dangerouslySetInnerHTML={{ __html: custom_title as TrustedHTML }}
                />
                {custom_data?.sections?.length !== 0 && (
                    <div className="faq__chapters">
                        {(custom_data?.sections as FaqSection[])?.map(({ title, icon, items }, index) => {
                            const opened: boolean = openedChapterIndices.includes(index)
                            return (
                                <div
                                    className={`faq__chapter ${opened ? 'opened' : ''} animate animate-small`}
                                    key={`section-${index}`}
                                    onClick={() => toggleChapter(index)}
                                >
                                    <div className="faq__chapter-top">
                                        <div className="faq__chapter-title">
                                            <Icon className="faq__chapter-title-sign" icon={icon} />
                                            <div className="faq__chapter-title-text">{title}</div>
                                        </div>
                                        <Icon className={`faq__chapter-chevron ${opened ? 'reverted' : ''}`} svg={chevron} />
                                    </div>
                                    {opened && (
                                        <div className="faq__chapter-questions">
                                            {items?.map((item, i) => <FaqQuestion {...item} key={`question-${index}-${i}`} />)}
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                )}
                {custom_data?.items?.length !== 0 && (
                    <div className="faq__list-questions">
                        {(custom_data?.items as FaqItem[])?.map((item, i) => <FaqQuestion {...item} key={`question-${i}`} />)}
                    </div>
                )}
            </div>
        </InfoLayout>
    )
}

mountForShopify('react-faq-root', Faq)

export default Faq
