import {Link} from 'react-router-dom'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'

import {
  MdHomeIcon,
  HiFireIcon,
  SiYoutubegamingIcon,
  RiMenuAddLineIcon,
  SideBarContainer,
  MenuContainer,
  MenuItemList,
  SidebarContainer,
  SidebarHeading,
  SidebarImg,
  Sidebarparagraph,
} from './styledComponents'

const SideNavBar = () => (
  <ThemeAndVideoContext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const bgcolor = isDarkTheme ? '#231f20' : '#f8fafc'
      const textcolor = isDarkTheme ? '#f8fafc' : '#1e293b'
      const iconcolor = '#64748b'
      const bgHover = isDarkTheme ? '#424242' : '#cbd5e1'

      return (
        <SideBarContainer bgcolor={bgcolor}>
          <MenuContainer>
            <MenuItemList bgHover={bgHover}>
              <MdHomeIcon iconcolor={iconcolor} />
              <Link
                to="/"
                style={{
                  textDecoration: 'none',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: `${textcolor}`,
                }}
              >
                Home
              </Link>
            </MenuItemList>
            <MenuItemList bgHover={bgHover}>
              <HiFireIcon iconcolor={iconcolor} />
              <Link
                to="/trending"
                style={{
                  textDecoration: 'none',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: `${textcolor}`,
                }}
              >
                Trending
              </Link>
            </MenuItemList>
            <MenuItemList bgHover={bgHover}>
              <SiYoutubegamingIcon iconcolor={iconcolor} />
              <Link
                to="/gaming"
                style={{
                  textDecoration: 'none',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: `${textcolor}`,
                }}
              >
                Gaming
              </Link>
            </MenuItemList>
            <MenuItemList bgHover={bgHover}>
              <RiMenuAddLineIcon iconcolor={iconcolor} />
              <Link
                to="/saved-videos"
                style={{
                  textDecoration: 'none',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: `${textcolor}`,
                }}
              >
                Saved Videos
              </Link>
            </MenuItemList>
          </MenuContainer>
          <SidebarContainer>
            <SidebarHeading textcolor={textcolor}>CONTACT US</SidebarHeading>
            <SidebarImg
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
              alt="facebook logo"
            />
            <SidebarImg
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
              alt="twitter logo"
            />
            <SidebarImg
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
              alt="linked in logo"
            />
            <Sidebarparagraph textcolor={textcolor}>
              Enjoy! Now to see your channels and recommendations!
            </Sidebarparagraph>
          </SidebarContainer>
        </SideBarContainer>
      )
    }}
  </ThemeAndVideoContext.Consumer>
)

export default SideNavBar
