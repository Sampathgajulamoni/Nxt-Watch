import styled from 'styled-components'

export const GamingMainContainer = styled.div`
  display: flex;
  background-color: ${props => props.bgColor};
`

export const GamingContainer = styled.div`
  width: 100%;
  height: 100vh;
  overflow-y: auto;
  background-color: ${props => props.bgColor};
`

export const GamingTitleContainer = styled.div`
  display: flex;
  align-items: center;
  background-color: ${props => props.bannerBgColor};
`

export const IconGaming = styled.div`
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

export const TitleGaming = styled.h1`
  color: ${props => props.textColor};
  font-size: 25px;
  fon-weight: 700;
  font-family: Roboto;
`

export const GamingViedosList = styled.ul`
  list-style-type: none;
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 0px 10px;
  margin: 10px 0px;
  @media screen and (min-width: 768px) {
    flex-wrap: wrap;
    flex-direction: row;
    margin: 30px 0px;
  }
`

export const LoaderContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
`
