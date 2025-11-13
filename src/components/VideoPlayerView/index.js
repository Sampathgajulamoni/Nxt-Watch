import ReactPlayer from 'react-player'

import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'
import {BiListPlus} from 'react-icons/bi'

import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'

import {
  VideoPlayer,
  VideoTitle,
  PlayerVideoStatusContainer,
  VideoViewsAndPublish,
  ViedoDot,
  PlayerSocialButtonContainer,
  BtnContainer,
  SocialButton,
  HrLine,
  VideoChannelContainer,
  Channel,
  ChannelImage,
  ChannelContent,
  ChanneName,
  SubscribeViews,
  ChannerDescription,
  ButtonText,
} from './styledComponents'

const VideoPlayerView = props => {
  const {videoDetails, Dislike, Like, clickedLiked, clickedDisLiked} = props

  const onClickDisLikes = () => {
    clickedDisLiked()
  }

  const onClickLikes = () => {
    clickedLiked()
  }

  return (
    <ThemeAndVideoContext.Consumer>
      {value => {
        const {isDarkTheme, addVideo, savedVideos} = value
        const viewsAndSubscribersColor = isDarkTheme ? '#94a3b8' : '#64748b'
        const textColor = isDarkTheme ? '#f9f9f9' : '#231f20'
        const likeIconColor = Like ? '#2563eb' : '#64748b'
        const dislikeIconColor = Dislike ? '#2563eb' : '#64748b'

        let isSaved

        const index = savedVideos.findIndex(each => each.id === videoDetails.id)

        if (index === -1) {
          isSaved = false
        } else {
          isSaved = true
        }

        const onClickSaved = () => {
          addVideo(videoDetails)
        }

        const saveIconColor = isSaved ? '#2563eb' : textColor

        return (
          <VideoPlayer>
            <ReactPlayer url={videoDetails.videoUrl} controls width="100%" />
            <VideoTitle textColor={textColor}>{videoDetails.title}</VideoTitle>
            <PlayerVideoStatusContainer textColor={textColor}>
              <VideoViewsAndPublish
                viewsAndSubscribersColor={viewsAndSubscribersColor}
              >
                {videoDetails.viewCount} views
                <ViedoDot> &#8226; </ViedoDot> {videoDetails.publishedAt}
              </VideoViewsAndPublish>
              <PlayerSocialButtonContainer>
                <BtnContainer>
                  <SocialButton
                    type="button"
                    Color={likeIconColor}
                    onClick={onClickLikes}
                  >
                    <AiOutlineLike size={25} />
                    Like
                  </SocialButton>
                </BtnContainer>
                <BtnContainer>
                  <SocialButton
                    type="button"
                    Color={dislikeIconColor}
                    onClick={onClickDisLikes}
                  >
                    <AiOutlineDislike size={25} />
                    Dislike
                  </SocialButton>
                </BtnContainer>
                <BtnContainer>
                  <SocialButton
                    type="button"
                    Color={saveIconColor}
                    onClick={onClickSaved}
                  >
                    <BiListPlus size={25} />
                    <ButtonText>{isSaved ? 'Saved' : 'Save'}</ButtonText>
                  </SocialButton>
                </BtnContainer>
              </PlayerSocialButtonContainer>
            </PlayerVideoStatusContainer>
            <HrLine />
            <VideoChannelContainer>
              <Channel>
                <ChannelImage src={videoDetails.profile} alt="channel logo" />
                <ChannelContent>
                  <ChanneName textColor={textColor}>
                    {videoDetails.channel}
                  </ChanneName>
                  <SubscribeViews textColor={textColor}>
                    {videoDetails.subscriberCount} Subscribers
                  </SubscribeViews>
                </ChannelContent>
              </Channel>
              <ChannerDescription textColor={textColor}>
                {videoDetails.description}
              </ChannerDescription>
            </VideoChannelContainer>
          </VideoPlayer>
        )
      }}
    </ThemeAndVideoContext.Consumer>
  )
}

export default VideoPlayerView
