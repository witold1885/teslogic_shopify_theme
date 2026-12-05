import { useMemo, useState, type FC } from 'react'
import '../assets/styles/faq.scss'
import { mountForShopify } from './mount'
import { useAppSelector } from '../redux/hooks'
import { fetchContent } from '../redux/selectors/content'
import InfoLayout from '../layouts/InfoLayout'
import Icon from '../components/Common/Icon'

interface FaqSection {
    title: string
    icon: string
    items?: { title: string; content: string }[]
}

const chevron = (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 12L16 20L24 12" stroke="black" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

const Faq: FC = () => {
    const { custom_title, custom_data } = useAppSelector(fetchContent)

    const theme = useMemo(() => custom_data?.theme || 'light', [custom_data])

    console.log({ custom_title, custom_data })

    const [openedChapterIndex, setOpenedChapterIndex] = useState<number | null>(null)

    return (
        <InfoLayout className={`faq ${theme}`} theme={theme}>
            <div className="faq__wrap">
                <div className="faq__title">{custom_title}</div>
                {custom_data?.sections?.length !== 0 && (
                    <div className="faq__chapters">
                        {(custom_data?.sections as FaqSection[])?.map(({ title, icon, items }, index) => {
                            const opened: boolean = openedChapterIndex === index
                            return (
                                <div
                                    className={`faq__chapter ${opened ? 'opened' : ''}`}
                                    key={`section-${index}`}
                                    onClick={() => setOpenedChapterIndex(prev => prev !== index ? index : null)}
                                >
                                    <div className="faq__chapter-top">
                                        <div className="faq__chapter-title">
                                            <Icon className="faq__chapter-title-sign" icon={icon} />
                                            {/* <div class="faq__chapter-title-text faq__chapter-title-text-desktop">
                                                {{ block.settings.chapter }}
                                            </div>
                                            <div class="faq__chapter-title-text faq__chapter-title-text-mobile">
                                                {% if word_count > 2 %}
                                                    {{ title_array | slice: 0, 2 | join: ' ' }}<br>
                                                    {{ title_array | slice: 2, word_count | join: ' ' }}
                                                {% else %}
                                                    {{ block.settings.chapter }}
                                                {% endif %}
                                            </div> */}
                                            <div className="faq__chapter-title-text">{title}</div>
                                        </div>
                                        <Icon className={`faq__chapter-chevron ${opened ? 'reverted' : ''}`} svg={chevron} />
                                    </div>
                                    {opened && (
                                        <div className="faq__chapter-questions">
                                            {items?.map(({ title: question, content: answer }, i) => (
                                                <div className="faq__chapter-question" key={`question-${index}-${i}`}>
                                                    <div className="faq__chapter-question-text">
                                                        <span className="faq__chapter-question-badge">Q:</span>
                                                        <span>{question}</span>
                                                    </div>
                                                    <div className="faq__chapter-question-answer">
                                                        <span className="faq__chapter-question-badge">A:</span>
                                                        <span dangerouslySetInnerHTML={{ __html: answer }} />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>
        </InfoLayout>
    )
}

mountForShopify('react-faq-root', Faq)

export default Faq
