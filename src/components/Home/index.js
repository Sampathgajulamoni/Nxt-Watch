import {Component} from 'react'
import {AiOutlineClose} from 'react-icons/ai'
import {BsSearch} from 'react-icons/bs'
import Loader from 'react-loader-spinner'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import FailureView from '../FailureView'
import HomeVideoList from '../HomeVideoList'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import Navbar from '../Navbar'
import SideNavBar from '../SideNavBar'
import {
  HomeMaincontainer,
  HomeContainer,
  HomeBannerContainer,
  BannerLogoAndCloseContainer,
  BannerLogo,
  BannerDescription,
  GetItNowButton,
  CloseButton,
  SearchInputContainer,
  SearchInputValue,
  SearchInputButton,
  LoaderContainer,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component {
  state = {
    DisplayBanner: true,
    HomeVideos: [],
    SearchInput: '',
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount = () => {
    this.getViedos()
  }

  onClickCloseBanner = () => {
    this.setState({
      DisplayBanner: false,
    })
  }

  getViedos = async () => {
    const {SearchInput} = this.state

    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')

    const videoUrl = `https://apis.ccbp.in/videos/all?search=${SearchInput}`

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(videoUrl, options)
    if (response.ok === true) {
      const data = await response.json()
      const updatedData = data.videos.map(each => ({
        id: each.id,
        title: each.title,
        thumbnailUrl: each.thumbnail_url,
        name: each.channel.name,
        profileImageUrl: each.channel.profile_image_url,
        viewCount: each.view_count,
        publishedAt: each.published_at,
      }))
      this.setState({
        HomeVideos: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  onChangeSearchInput = event => {
    this.setState({SearchInput: event.target.value})
  }

  SeachInputResults = () => {
    this.getViedos()
  }

  onRetry = () => {
    this.setState({SearchInput: ''}, this.getViedos)
  }

  renderVideos = () => {
    const {HomeVideos} = this.state

    return <HomeVideoList homevideos={HomeVideos} onRetry={this.onRetry} />
  }

  renderFailureView = () => <FailureView onRetry={this.Retry} />

  renderLoadingView = () => (
    <LoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </LoaderContainer>
  )

  renderHomeViedos = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderVideos()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    const {DisplayBanner, SearchInput} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken === undefined) {
      return <Redirect to="/" />
    }

    return (
      <ThemeAndVideoContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          const bgcolor = isDarkTheme ? '#181818' : '#f9f9f9'
          const searchbtnBgcolor = isDarkTheme ? '#212121' : '#e2e8f0'

          return (
            <>
              <Navbar />
              <HomeMaincontainer data-testid="home" bgcolor={bgcolor}>
                <SideNavBar />
                <HomeContainer>
                  {DisplayBanner ? (
                    <HomeBannerContainer data-testid="banner">
                      <BannerLogoAndCloseContainer>
                        <BannerLogo
                          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                          alt="nxt watch logo"
                        />
                        <BannerDescription>
                          Buy Nxt Watch Premium prepaid plans with <br />
                          UPI
                        </BannerDescription>
                        <GetItNowButton>GET IT NOW</GetItNowButton>
                      </BannerLogoAndCloseContainer>
                      <CloseButton
                        data-testid="close"
                        onClick={this.onClickCloseBanner}
                      >
                        <AiOutlineClose size={25} />
                      </CloseButton>
                    </HomeBannerContainer>
                  ) : null}
                  <SearchInputContainer>
                    <SearchInputValue
                      type="search"
                      value={SearchInput}
                      onChange={this.onChangeSearchInput}
                    />
                    <SearchInputButton
                      searchbtnBgcolor={searchbtnBgcolor}
                      type="button"
                      data-testid="searchButton"
                      onClick={this.SeachInputResults}
                    >
                      <BsSearch
                        color="#64748b"
                        size={16}
                        data-testid="searchButton"
                      />
                    </SearchInputButton>
                  </SearchInputContainer>
                  {this.re}
                  {this.renderHomeViedos()}
                </HomeContainer>
              </HomeMaincontainer>
            </>
          )
        }}
      </ThemeAndVideoContext.Consumer>
    )
  }
}

export default Home
