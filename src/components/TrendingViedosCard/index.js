import {Link} from 'react-router-dom'
import {
  TrendingViedosItem,
  TrendingThumbnailImage,
  TrendingDetails,
  ProfileImage,
  TredingContent,
  TrendingTitle,
  TredingChannelName,
  TredningViewAndDate,
  TrendingDotTre,
  TrendingDot,
  TrendingNameViews,
} from './styledComponents'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'

const TrendingViedosCard = props => {
  const {trendingvideos} = props
  const {
    id,
    title,
    thumbnailUrl,
    name,
    ProfileImageUrl,
    viewCount,
    publishedAt,
  } = trendingvideos

  return (
    <ThemeAndVideoContext.Consumer>
      {Value => {
        const {isDarkTheme} = Value
        const titleColor = isDarkTheme ? '#f9f9f9' : '#212121'
        const textColor = isDarkTheme ? '#94a3b8' : '#64748b'

        return (
          <Link to={`/videos/${id}`} style={{textDecoration: 'none'}}>
            <TrendingViedosItem>
              <TrendingThumbnailImage
                src={thumbnailUrl}
                alt="video thumbnail"
              />
              <TrendingDetails>
                <ProfileImage src={ProfileImageUrl} alt="channel logo" />
                <TredingContent>
                  <TrendingTitle titleColor={titleColor}>{title}</TrendingTitle>
                  <TrendingNameViews>
                    <TredingChannelName titleColor={titleColor}>
                      {name}
                    </TredingChannelName>
                    <TredningViewAndDate textColor={textColor}>
                      <TrendingDotTre>&#8226;</TrendingDotTre> {viewCount} views{' '}
                      <TrendingDot>&#8226;</TrendingDot> {publishedAt}
                    </TredningViewAndDate>
                  </TrendingNameViews>
                </TredingContent>
              </TrendingDetails>
            </TrendingViedosItem>
          </Link>
        )
      }}
    </ThemeAndVideoContext.Consumer>
  )
}

export default TrendingViedosCard
