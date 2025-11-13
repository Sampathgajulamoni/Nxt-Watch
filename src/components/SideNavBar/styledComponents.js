import styled from 'styled-components'
import {MdHome} from 'react-icons/md'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'
import {RiMenuAddLine} from 'react-icons/ri'

export const MdHomeIcon = styled(MdHome)`
  margin-right: 25px;
  font-size: 20px;
  cursor: pointer;
  color: ${props => props.iconcolor};
  :hover {
    fill: #ff0000;
  }
`
export const HiFireIcon = styled(HiFire)`
  margin-right: 25px;
  font-size: 20px;
  cursor: pointer;
  color: ${props => props.iconcolor};
  :hover {
    fill: #ff0000;
  }
`
export const SiYoutubegamingIcon = styled(SiYoutubegaming)`
  margin-right: 25px;
  font-size: 20px;
  cursor: pointer;
  color: ${props => props.iconcolor};
  :hover {
    fill: #ff0000;
  }
`

export const RiMenuAddLineIcon = styled(RiMenuAddLine)`
  margin-right: 25px;
  font-size: 20px;
  cursor: pointer;
  color: ${props => props.iconcolor};
  :hover {
    fill: #ff0000;
  }
`

export const SideBarContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 18%;
  padding-left: 10px;
  height: 100vh;
  background-color: ${props => props.bgcolor};
  @media (max-width: 991px) {
    width: 25%;
  }

  @media (max-width: 767px) {
    display: none;
  }
`

export const MenuContainer = styled.ul`
  list-style-type: none;
  padding-left: 0px;
  margin-bottom: 24px;
`

export const MenuItemList = styled.li`
    display:flex;
    align-items:center;
    margin-bottom: 15px;
    line-height: 2;
    padding-left: 5px;
    &:hover {
    background-color: ${props => props.bgHover};
`

export const SidebarContainer = styled.div`
  background-color: transparent;
  width: 100%;
`

export const SidebarHeading = styled.h1`
  font-size: 21px;
  color: '#424242';
  font-family: 'Roboto';
  color: ${props => props.textcolor};
`

export const SidebarImg = styled.img`
  width: 35px;
  margin: 5px;
`

export const Sidebarparagraph = styled.p`
  font-size: 16px;
  font-family: 'Roboto';
  color: #424242;
  line-height: 1.7;
  color: ${props => props.textcolor};
`
