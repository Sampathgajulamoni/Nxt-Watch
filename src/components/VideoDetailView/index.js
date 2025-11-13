import {Component} from 'react'

import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {
  ViedoplayerMainContainer,
  ViedoViewContainer,
  LoaderContainer,
} from './styledComponents'

import FailureView from '../FailureView'
import Navbar from '../Navbar'
import SideNavBar from '../SideNavBar'
import VideoPlayerView from '../VideoPlayerView'

import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class VideoDetailView extends Component {
  state = {
    videoDetails: [],
    APiStatus: apiStatusConstants.initial,
    Like: false,
    Dislike: false,
  }

  componentDidMount() {
    this.getVideosDetails()
  }

  formatdata = data => ({
    id: data.video_details.id,
    title: data.video_details.title,
    videoUrl: data.video_details.video_url,
    thumbnailUrl: data.video_details.thumbnail_url,
    channel: data.video_details.channel.name,
    profile: data.video_details.channel.profile_image_url,
    subscriberCount: data.video_details.channel.subscriber_count,
    viewCount: data.video_details.view_count,
    publishedAt: data.video_details.published_at,
    description: data.video_details.description,
  })

  getVideosDetails = async () => {
    this.setState({APiStatus: apiStatusConstants.inProgress})

    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')

    const Apiurl = `https://apis.ccbp.in/videos/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(Apiurl, options)

    if (response.ok === true) {
      const data = await response.json()
      const updateddata = this.formatdata(data)
      this.setState({
        videoDetails: updateddata,
        APiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        APiStatus: apiStatusConstants.failure,
      })
    }
  }

  clickedLiked = () => {
    this.setState(prevState => ({
      Like: !prevState.Like,
      Dislike: false,
    }))
  }

  clickedDisLiked = () => {
    this.setState(prevState => ({
      Dislike: !prevState.Dislike,
      Like: false,
    }))
  }

  renderVideoDetailView = () => {
    const {videoDetails, Like, Dislike} = this.state
    return (
      <VideoPlayerView
        videoDetails={videoDetails}
        Dislike={Dislike}
        Like={Like}
        clickedLiked={this.clickedLiked}
        clickedDisLiked={this.clickedDisLiked}
      />
    )
  }

  onRetry = () => {
    this.getVideosDetails()
  }

  renderFailure = () => <FailureView onRetry={this.onRetry} />

  renderLoaderView = () => (
    <LoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </LoaderContainer>
  )

  renderVideos = () => {
    const {APiStatus} = this.state

    switch (APiStatus) {
      case apiStatusConstants.success:
        return this.renderVideoDetailView()
      case apiStatusConstants.failure:
        return this.renderFailure()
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
          return (
            <>
              <Navbar />
              <ViedoplayerMainContainer>
                <SideNavBar />
                <ViedoViewContainer
                  data-testid="videoItemDetails"
                  bgColor={bgColor}
                >
                  {this.renderVideos()}
                </ViedoViewContainer>
              </ViedoplayerMainContainer>
            </>
          )
        }}
      </ThemeAndVideoContext.Consumer>
    )
  }
}

export default VideoDetailView
