import {Component} from 'react'

import {HiFire} from 'react-icons/hi'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import {
  TrendingContainer,
  TrendingTitleContainer,
  IconTrending,
  TitleTrending,
  TrendingMainContainer,
  TrendingVideosList,
  LoaderContainer,
} from './styledComponents'
import SideNavBar from '../SideNavBar'
import Navbar from '../Navbar'
import FailureView from '../FailureView'
import TrendingViedosCard from '../TrendingViedosCard'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Trending extends Component {
  state = {
    TrendingViedos: [],
    ApiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getTrendingViedos()
  }

  getTrendingViedos = async () => {
    this.setState({ApiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const TrendingApiurl = 'https://apis.ccbp.in/videos/trending'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(TrendingApiurl, options)
    console.log(response)
    if (response.ok === true) {
      const data = await response.json()
      console.log(data)
      const updateddata = data.videos.map(eachdata => ({
        id: eachdata.id,
        title: eachdata.title,
        thumbnailUrl: eachdata.thumbnail_url,
        name: eachdata.channel.name,
        ProfileImageUrl: eachdata.channel.profile_image_url,
        viewCount: eachdata.view_count,
        publishedAt: eachdata.published_at,
      }))
      this.setState({
        TrendingViedos: updateddata,
        ApiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        ApiStatus: apiStatusConstants.failure,
      })
    }
  }

  renderLoaderView = () => (
    <LoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </LoaderContainer>
  )

  renderTrendingViedos = () => {
    const {TrendingViedos} = this.state
    return (
      <TrendingVideosList>
        {TrendingViedos.map(eachdata => (
          <TrendingViedosCard trendingvideos={eachdata} key={eachdata.id} />
        ))}
      </TrendingVideosList>
    )
  }

  onRetry = () => {
    this.getTrendingViedos()
  }

  renderFailureView = () => <FailureView onRetry={this.onRetry} />

  renderTrendingMainVideos = () => {
    const {ApiStatus} = this.state

    switch (ApiStatus) {
      case apiStatusConstants.success:
        return this.renderTrendingViedos()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoaderView()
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
              <TrendingMainContainer bgColor={bgColor}>
                <SideNavBar />
                <TrendingContainer bgColor={bgColor}>
                  <TrendingTitleContainer bannerBgColor={bannerBgColor}>
                    <IconTrending bgColor={bgColor}>
                      <HiFire size={35} color="#ff0000" />
                    </IconTrending>
                    <TitleTrending textColor={textColor}>
                      Trending
                    </TitleTrending>
                  </TrendingTitleContainer>
                  {this.renderTrendingMainVideos()}
                </TrendingContainer>
              </TrendingMainContainer>
            </>
          )
        }}
      </ThemeAndVideoContext.Consumer>
    )
  }
}

export default Trending
