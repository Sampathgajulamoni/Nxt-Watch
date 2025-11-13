import {Link} from 'react-router-dom'
import {
  GamingItem,
  GamingThumail,
  GamingTitle,
  GamingCount,
  GamingContent,
} from './styledComponents'

import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'

const GamingVideosCard = props => {
  const {Game} = props
  const {id, title, thumbnailUrl, viewCount} = Game

  return (
    <ThemeAndVideoContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        const titleColor = isDarkTheme ? '#f9f9f9' : '#212121'
        const textColor = isDarkTheme ? '#94a3b8' : '#64748b'
        return (
          <Link to={`/videos/${id}`} style={{textDecoration: 'none'}}>
            <GamingItem>
              <GamingThumail src={thumbnailUrl} alt="video thumbnail" />
              <GamingContent>
                <GamingTitle titleColor={titleColor}>{title}</GamingTitle>
                <GamingCount textColor={textColor}>
                  {viewCount} Watching Worldwide
                </GamingCount>
              </GamingContent>
            </GamingItem>
          </Link>
        )
      }}
    </ThemeAndVideoContext.Consumer>
  )
}

export default GamingVideosCard
