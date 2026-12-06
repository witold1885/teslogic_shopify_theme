import type { FC } from 'react'
import '../assets/styles/static.scss'
import { mountForShopify } from './mount'
import { useAppSelector } from '../redux/hooks'
import { fetchContent } from '../redux/selectors/content'
import InfoLayout from '../layouts/InfoLayout'

const Static: FC = () => {
    const { custom_data } = useAppSelector(fetchContent)

    return (
        <InfoLayout className="static">
            <div className="static-content" dangerouslySetInnerHTML={{ __html: custom_data?.content }} />
        </InfoLayout>
    )
}

mountForShopify('react-static-root', Static)

export default Static
