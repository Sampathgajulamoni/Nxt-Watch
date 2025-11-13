import styled from 'styled-components'

export const SavedMainContainer = styled.div`
  display: flex;
  background-color: ${props => props.bgColor};
`

export const SavedContainer = styled.div`
  width: 100%;
  height: 100vh;
  overflow-y: auto;
  background-color: ${props => props.bgColor};
`

export const SavedTitleContainer = styled.div`
  display: flex;
  align-items: center;
  background-color: ${props => props.bannerBgColor};
`

export const IconSaved = styled.div`
  background-color: ${props => props.bgColor};
  font-size: 30px;
  margin: 20px 20px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const TitleSaved = styled.h1`
  color: ${props => props.textColor};
  font-size: 25px;
  fon-weight: 700;
  font-family: Roboto;
`

export const SavedVideosList = styled.ul`
  list-style-type: none;
  display: flex;
  flex-direction: column;
  padding: 0px 10px;
  margin: 10px 0px;
`

export const LoaderContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
`

export const NoSavedVideosView = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: none;
  width: 100%;
`

export const NoSavedVideosImage = styled.img`
  width: 200px;
  @media screen and (min-width: 768px) {
    width: 450px;
  }
`
export const NoSavedVideosHeading = styled.h1`
  font-family: Roboto;
  font-size: 25px;
  color: ${props => props.headingColor};
  text-align: center;
`

export const NoSavedVideosNote = styled.p`
  font-family: Roboto;
  font-size: 18px;
  color: ${props => props.noteColor};
  text-align: center;
`
