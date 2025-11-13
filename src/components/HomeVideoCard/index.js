import {Link} from 'react-router-dom'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'

import {
  HomePageList,
  ThumNailImage,
  VideoDetails,
  ProfileImage,
  ContentSection,
  ViedeoHeading,
  ViedeoPara,
  ViewsAndDate,
  Dot,
} from './styledComponents'

const HomeVideoCard = props => {
  const {viedos} = props
  const {
    id,
    title,
    thumbnailUrl,
    name,
    profileImageUrl,
    viewCount,
    publishedAt,
  } = viedos
  return (
    <ThemeAndVideoContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        const titlename = isDarkTheme ? '#f9f9f9' : '#313131'
        const channelviewer = isDarkTheme ? '#94a3b8' : '#64748b'

        return (
          <Link to={`/videos/${id}`} style={{textDecoration: 'none'}}>
            <HomePageList>
              <ThumNailImage src={thumbnailUrl} alt="video thumbnail" />
              <VideoDetails>
                <ProfileImage src={profileImageUrl} alt="channel logo" />
                <ContentSection>
                  <ViedeoHeading titlename={titlename}>{title}</ViedeoHeading>
                  <ViedeoPara titlename={titlename}>{name}</ViedeoPara>
                  <ViewsAndDate channelviewer={channelviewer}>
                    {viewCount} views <Dot>&#8226;</Dot> {publishedAt} years ago
                  </ViewsAndDate>
                </ContentSection>
              </VideoDetails>
            </HomePageList>
          </Link>
        )
      }}
    </ThemeAndVideoContext.Consumer>
  )
}

export default HomeVideoCard
