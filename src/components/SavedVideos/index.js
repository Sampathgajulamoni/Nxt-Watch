import {CgPlayListAdd} from 'react-icons/cg'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import {
  SavedMainContainer,
  SavedContainer,
  SavedTitleContainer,
  IconSaved,
  TitleSaved,
  SavedVideosList,
  NoSavedVideosView,
  NoSavedVideosImage,
  NoSavedVideosHeading,
  NoSavedVideosNote,
} from './styledComponents'

import Navbar from '../Navbar'
import SideNavBar from '../SideNavBar'
import TrendingViedosCard from '../TrendingViedosCard'

const SavedVideos = () => (
  <ThemeAndVideoContext.Consumer>
    {value => {
      const {isDarkTheme, savedVideos} = value
      const bgColor = isDarkTheme ? '#0f0f0f' : '#f9f9f9'
      const bannerBgColor = isDarkTheme ? '#181818' : '#ebebeb'
      const textColor = isDarkTheme ? '#f9f9f9' : '#231f20'
      const headingColor = isDarkTheme ? '#f1f5f9' : '#1e293b'
      const noteColor = isDarkTheme ? '#e2e8f0' : '#475569'
      return (
        <>
          <Navbar />
          <SavedMainContainer bgColor={bgColor}>
            <SideNavBar />
            <SavedContainer data-testid="savedVideos" bgColor={bgColor}>
              {savedVideos.length > 0 ? (
                <>
                  <SavedTitleContainer bannerBgColor={bannerBgColor}>
                    <IconSaved bgColor={bgColor}>
                      <CgPlayListAdd size={35} color="#ff0000" />
                    </IconSaved>
                    <TitleSaved textColor={textColor}>Saved Videos</TitleSaved>
                  </SavedTitleContainer>
                  <SavedVideosList>
                    {savedVideos.map(eachdata => (
                      <TrendingViedosCard
                        trendingvideos={eachdata}
                        key={eachdata.id}
                      />
                    ))}
                  </SavedVideosList>
                </>
              ) : (
                <NoSavedVideosView>
                  <NoSavedVideosImage
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                    alt="no saved videos"
                  />
                  <NoSavedVideosHeading headingColor={headingColor}>
                    No saved videos found
                  </NoSavedVideosHeading>
                  <NoSavedVideosNote noteColor={noteColor}>
                    You can save your videos while watching them
                  </NoSavedVideosNote>
                </NoSavedVideosView>
              )}
            </SavedContainer>
          </SavedMainContainer>
        </>
      )
    }}
  </ThemeAndVideoContext.Consumer>
)

export default SavedVideos
