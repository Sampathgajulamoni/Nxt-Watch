import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'

import {
  Faliurecontainer,
  FaliureImg,
  FaliureHeading,
  FailureParagraph,
  FaliureButton,
} from './styledComponents'

const FailureView = props => {
  const {onRetry} = props

  const onClickRetry = () => {
    onRetry()
  }

  return (
    <ThemeAndVideoContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        const failTextColor = isDarkTheme ? '#f9f9f9' : '#1e293b'
        const tryTextColor = isDarkTheme ? '#94a3b8' : '#475569'
        return (
          <Faliurecontainer>
            <FaliureImg
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
              alt="failure view"
            />
            <FaliureHeading failTextColor={failTextColor}>
              Oops! Something Went Wrong
            </FaliureHeading>
            <FailureParagraph tryTextColor={tryTextColor}>
              We are having some trouble to complete your request. <br /> Please
              try again later.
            </FailureParagraph>
            <FaliureButton type="button" onClick={onClickRetry}>
              Retry
            </FaliureButton>
          </Faliurecontainer>
        )
      }}
    </ThemeAndVideoContext.Consumer>
  )
}

export default FailureView
