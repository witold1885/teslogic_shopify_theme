import type { FC } from 'react'
import '../assets/styles/faq.scss'
import { mountForShopify } from './mount'
import { useAppSelector } from '../redux/hooks'
import { fetchContent } from '../redux/selectors/content'
import InfoLayout from '../layouts/InfoLayout'

const Faq: FC = () => {
    const { custom_title, custom_data } = useAppSelector(fetchContent)

    console.log({ custom_title, custom_data })

    return (
        <InfoLayout className="faq">
            <div className="faq__wrap">
                <div className="faq__title">{custom_title}</div>
            </div>
        </InfoLayout>
    )
}

mountForShopify('react-faq-root', Faq)

export default Faq
