import {Component} from 'react'
import Cookies from 'js-cookie'
import {HiFire} from 'react-icons/hi'
import Loader from 'react-loader-spinner'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import FailureView from '../FailureView'
import Navbar from '../Navbar'
import SideNavBar from '../SideNavBar'
import GamingVideosCard from '../GamingVideosCard'
import {
  GamingMainContainer,
  GamingContainer,
  GamingTitleContainer,
  IconGaming,
  TitleGaming,
  GamingViedosList,
  LoaderContainer,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Gaming extends Component {
  state = {
    GamingViedos: [],
    ApiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getGamingVideos()
  }

  getGamingVideos = async () => {
    this.setState({ApiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const GamingUrl = 'https://apis.ccbp.in/videos/gaming'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(GamingUrl, options)
    console.log(response)

    if (response.ok === true) {
      const data = await response.json()
      console.log(data)
      const updateddata = data.videos.map(eachdata => ({
        id: eachdata.id,
        title: eachdata.title,
        thumbnailUrl: eachdata.thumbnail_url,
        viewCount: eachdata.view_count,
      }))
      this.setState({
        GamingViedos: updateddata,
        ApiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        ApiStatus: apiStatusConstants.failure,
      })
    }
  }

  renderLoadingView = () => (
    <LoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </LoaderContainer>
  )

  renderGamingView = () => {
    const {GamingViedos} = this.state
    return (
      <GamingViedosList>
        {GamingViedos.map(eachgame => (
          <GamingVideosCard Game={eachgame} key={eachgame.id} />
        ))}
      </GamingViedosList>
    )
  }

  onRetry = () => {
    this.getGamingVideos()
  }

  renderFailureView = () => {
    ;<FailureView onRetry={this.onRetry} />
  }

  renderGamingMainVideos = () => {
    const {ApiStatus} = this.state

    switch (ApiStatus) {
      case apiStatusConstants.success:
        return this.renderGamingView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <ThemeAndVideoContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          const bgColor = isDarkTheme ? '#0f0f0f' : '#f9f9f9'
          const textColor = isDarkTheme ? '#f9f9f9' : '#231f20'
          const bannerBgColor = isDarkTheme ? '#181818' : '#ebebeb'
          return (
            <>
              <Navbar />
              <GamingMainContainer bgColor={bgColor}>
                <SideNavBar />
                <GamingContainer bgColor={bgColor}>
                  <GamingTitleContainer bannerBgColor={bannerBgColor}>
                    <IconGaming bgColor={bgColor}>
                      <HiFire size={35} color="#ff0000" />
                    </IconGaming>
                    <TitleGaming textColor={textColor}>Gaming</TitleGaming>
                  </GamingTitleContainer>
                  {this.renderGamingMainVideos()}
                </GamingContainer>
              </GamingMainContainer>
            </>
          )
        }}
      </ThemeAndVideoContext.Consumer>
    )
  }
}

export default Gaming
