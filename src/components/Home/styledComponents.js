import styled from 'styled-components'

export const HomeMaincontainer = styled.div`
  display: flex;
  background-color: ${props => props.bgcolor};
`

export const HomeContainer = styled.div`
  width: 100%;
  height: 100vh;
  overflow-y: auto;
`

export const HomeBannerContainer = styled.div`
  padding: 10px;
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  margin-bottom: 14px;
  display: flex;
  justify-content: space-between;
  @media (max-width: 767px) {
    width: 100%;
    min-height: 200px;
  }
`
export const BannerLogoAndCloseContainer = styled.div``

export const BannerLogo = styled.img`
  height: 50px;
  width: 150px;
`

export const BannerDescription = styled.p`
  font-size: 16px;
  font-family: 'Roboto';
  margin: 16px 0px;
  line-height: 1.5;
  font-weight: 500;
  color: #383838;
`

export const GetItNowButton = styled.button`
  background-color: transparent;
  cursor: pointer;
  outline: none;
  color: #383838;
  border: 2px solid #383838;
  padding: 10px 12px;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 700;
`

export const CloseButton = styled.button`
  background-color: transparent;
  display: flex;
  align-items: flex-start;
  outline: none;
  cursor: pointer;
  border: none;
  margin-right: 5px;
`

export const SearchInputContainer = styled.div`
  display: flex;
  padding: 20px 10px 10px 10px;
  align-items: center;
`

export const SearchInputValue = styled.input`
  padding: 10px 12px 10px 12px;
  font-size: 18px;
  font-family: 'Roboto';
  color: #7e858e;
  background-color: transparent;
  width: 350px;
  border: 1px solid rgb(126, 133, 142);
`

export const SearchInputButton = styled.button`
  padding: 8px 10px 8px 10px;
  font-size: 18px;
  font-family: 'Roboto';
  height: 46px;
  border: 1px solid rgb(126, 133, 142);
  width: 60px;
  background-color: ${props => props.searchbtnBgcolor};
`

export const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 80px;
`
