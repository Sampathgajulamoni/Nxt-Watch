import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import HomeVideoCard from '../HomeVideoCard'
import {
  NovideoView,
  Novideoimg,
  NovideoHeading,
  Novideopara,
  RetryBtn,
  ViedoCardList,
} from './styledComponents'

const HomeVideoList = props => {
  const {homevideos, onRetry} = props
  const videoscount = homevideos.length

  const onClickRetry = () => {
    onRetry()
  }

  return (
    <ThemeAndVideoContext.Consumer>
      {value => {
        const {isDarkTheme} = value

        const noResulttextColor = isDarkTheme ? '#f9f9f9' : '#1e293b'
        const tryTextColor = isDarkTheme ? '#94a3b8' : '#475569'

        return videoscount > 0 ? (
          <ViedoCardList>
            {homevideos.map(eachviedos => (
              <HomeVideoCard viedos={eachviedos} key={eachviedos.id} />
            ))}
          </ViedoCardList>
        ) : (
          <NovideoView>
            <Novideoimg
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
              alt="no videos"
            />
            <NovideoHeading textcolor={noResulttextColor}>
              No Search results found
            </NovideoHeading>
            <Novideopara textcolor={noResulttextColor}>
              Try different key words or remove search filter
            </Novideopara>
            <RetryBtn onClick={onClickRetry} Retrytextcolor={tryTextColor}>
              Retry
            </RetryBtn>
          </NovideoView>
        )
      }}
    </ThemeAndVideoContext.Consumer>
  )
}

export default HomeVideoList
