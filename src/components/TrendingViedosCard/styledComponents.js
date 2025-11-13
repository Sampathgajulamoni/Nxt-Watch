import styled from 'styled-components'

export const TrendingViedosItem = styled.li`
  display: flex;
  width: 100%;
  background-color: none;
  padding: 0px;
  flex-direction: column;
  margin: 20px 0px;
  @media screen and (min-width: 768px) {
    flex-direction: row;
  }
`

export const TrendingThumbnailImage = styled.img`
  width: 100%;
  @media screen and (min-width: 768px) {
    width: 300px;
  }
`

export const TrendingDetails = styled.div`
  display: flex;
  padding: 10px 0px;
`
export const ProfileImage = styled.img`
  width: 40px;
  height: 40px;
  margin-right: 14px;
  @media screen and (min-width: 768px) {
    display: none;
  }
`

export const TredingContent = styled.div`
  display: flex;
  flex-direction: column;
  @media screen and (min-width: 768px) {
    margin-left: 20px;
  }
`

export const TrendingTitle = styled.p`
font-size:16px;
color:${props => props.titleColor}};
font-family:Roboto;
font-weight:700;
`
export const TredningViewAndDate = styled.p`
  font-size: 12px;
  color: ${props => props.textColor};
  font-family: Roboto;
`
export const TredingChannelName = styled.p`
font-size:12px;
margin:0px;
color:${props => props.titleColor}};
font-family:Roboto;
`

export const TrendingDotTre = styled.span`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  margin: 0px 10px;
  @media screen and (min-width: 768px) {
    display: none;
  }
`
export const TrendingDot = styled.span`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  margin: 0px 10px;
`

export const TrendingNameViews = styled.div`
  display: flex;
  align-items: center;
  @media screen and (min-width: 576px) {
    flex-direction: column;
    align-items: flex-start;
  }
`
