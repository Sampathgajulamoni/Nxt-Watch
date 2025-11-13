import styled from 'styled-components'

export const VideoPlayer = styled.div`
  padding: 10px 10px;
  overflow-y: auto;
`
export const VideoTitle = styled.p`
  color: ${props => props.textColor};
  font-size: 21px;
  font-weight: 700;
  font-family: Roboto;
`

export const PlayerVideoStatusContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  @media screen and (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`
export const VideoViewsAndPublish = styled.p`
  color: ${props => props.viewsAndSubscribersColor};
  font-size: 16px;
  font-weight: 500;
  font-family: Roboto;
`

export const ViedoDot = styled.span`
  height: 20px;
  width: 20px;
  border-radius: 50%;
  margin: 0px 10px;
`

export const PlayerSocialButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`

export const BtnContainer = styled.div`
  display: flex;
  align-items: center;
  background: none;
`

export const SocialButton = styled.button`
  border: none;
  background: none;
  display: flex;
  align-items: center;
  margin-right: 10px;
  color: ${props => props.Color};
`

export const HrLine = styled.hr`
  border: 1px solid #909090;
`

export const VideoChannelContainer = styled.div`
  display: flex;
  flex-direction: column;
`

export const Channel = styled.div`
  display: flex;
  align-items: flex-start;
`

export const ChannelImage = styled.img`
  height: 40px;
  width: 40px;
  margin-right: 10px;
`

export const ChannelContent = styled.div`
  display: flex;
  flex-direction: column;
`
export const ChanneName = styled.p`
  color: ${props => props.textColor};
  font-size: 18px;
  font-weight: 700;
  font-family: Roboto;
`

export const SubscribeViews = styled.p`
  color: ${props => props.textColor};
  font-size: 16px;
  font-family: Roboto;
  margin: 0px;
`

export const ChannerDescription = styled.p`
  color: ${props => props.textColor};
  font-size: 16px;
  font-family: Roboto;
`

export const ButtonText = styled.span`
  font-size: 14px;
  margin-left: 5px;
`
