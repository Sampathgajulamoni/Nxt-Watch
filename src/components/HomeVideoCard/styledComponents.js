import styled from 'styled-components'

export const HomePageList = styled.li`
  list-style-type: none;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  @media screen and (min-width: 768px) {
    width: 280px;
    margin: 10px 20px 10px 0px;
  }
`

export const ThumNailImage = styled.img`
  width: 100%;
`
export const VideoDetails = styled.div`
  display: flex;
  justify-content: flex-start;
  width: 100%;
  padding-left: 0px;
  margin: 10px 12px 10px 12px;
`

export const ProfileImage = styled.img`
  height: 30px;
  width: 30px;
  border-radius: 50px;
  margin-right: 10px;
`

export const ContentSection = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
`

export const ViedeoHeading = styled.p`
  font-size: 16px;
  color: ${props => props.titlename};
  font-family: Roboto;
  margin: 0px;
`

export const ViedeoPara = styled.p`
  font-size: 16px;
  color: ${props => props.titlename};
  font-family: Roboto;
  margin: 0px;
  padding-top: 10px;
`

export const Dot = styled.span`
  width: 20px;
  height: 20px;
  padding: 0px 2px 0px 2px;
  font-weight: bold;
`

export const ViewsAndDate = styled.p`
  font-size: 16px;
  font-family: Roboto;
  color: ${props => props.channelviewer};
`
