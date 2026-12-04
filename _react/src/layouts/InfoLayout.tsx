import type { FC } from 'react'
import Layout, { type LayoutProps } from './Layout'

const InfoLayout: FC<LayoutProps> = ({ className, theme = 'light', children }) => (
    <Layout theme={theme} orderButton={false}>
        <div {...{className}}>
            {children}
        </div>
    </Layout>
)

export default InfoLayout
