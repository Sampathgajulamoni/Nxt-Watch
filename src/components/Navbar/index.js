import {Component} from 'react'
import Popup from 'reactjs-popup'
import {FaMoon} from 'react-icons/fa'
import {BsBrightnessHigh} from 'react-icons/bs'
import {MdMenu} from 'react-icons/md'
import {FiLogOut} from 'react-icons/fi'
import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'

import {
  NavButton,
  ProfileImage,
  Logoutbtn,
  ModalContainer,
  ModalDescription,
  ButtonContainer,
  CloseBtn,
  ConfirmBtn,
  ListItem,
  NavbarSmallContainer,
  NavLogo,
  NavItemContainer,
  MenuContainer,
  NavbarLargeContainer,
} from './styledComponents'

import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'

class Navbar extends Component {
  state = {
    isMenuClicked: false,
  }

  onCLickMenu = () => {
    this.setState(prevState => ({
      isMenuClicked: !prevState.isMenuClicked,
    }))
  }

  onClicklogout = () => {
    const {history} = this.props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  render() {
    const {isMenuClicked} = this.state
    return (
      <ThemeAndVideoContext.Consumer>
        {value => {
          const {isDarkTheme, toggleTheme} = value
          const bgColor = isDarkTheme ? '#212121' : '#f9f9f9'
          const navLogo = isDarkTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
          const navIconColor = isDarkTheme ? '#212121' : null
          const smallNavMenuContainerBgColor = isDarkTheme
            ? '#212121'
            : '#f9f9f9'
          const smallNavMenuContainerTextColor = isDarkTheme
            ? '#ffffff'
            : '#0f0f0f'

          const logoutBtnColor = isDarkTheme ? '#f8fafc' : '#3b82f6'
          const modalBgColor = isDarkTheme ? '#212121' : '#cbd5e1'
          const modalText = isDarkTheme ? '#f4f4f4' : '#3b82f6'

          const onChangeTheme = () => {
            toggleTheme()
          }

          return (
            <>
              <NavbarSmallContainer bgColor={bgColor}>
                <Link to="/">
                  <NavLogo src={navLogo} alt="website logo" />
                </Link>
                <NavItemContainer>
                  <NavButton onClick={onChangeTheme} data-testid="theme">
                    {isDarkTheme ? (
                      <BsBrightnessHigh size={20} color="#ffffff" />
                    ) : (
                      <FaMoon size={20} />
                    )}
                  </NavButton>
                  <NavButton onClick={this.onCLickMenu}>
                    <MdMenu size={25} color={navIconColor} />
                  </NavButton>
                  <Popup
                    modal
                    trigger={
                      <NavButton>
                        <FiLogOut size={28} color={navIconColor} />
                      </NavButton>
                    }
                  >
                    {close => (
                      <ModalContainer modalBgColor={modalBgColor}>
                        <ModalDescription modalText={modalText}>
                          Are you sure, you want to logout?
                        </ModalDescription>
                        <ButtonContainer>
                          <CloseBtn
                            type="button"
                            data-testid="closeButton"
                            onClick={() => close()}
                          >
                            Cancel
                          </CloseBtn>
                          <ConfirmBtn
                            type="button"
                            onClick={this.onClicklogout}
                          >
                            Confirm
                          </ConfirmBtn>
                        </ButtonContainer>
                      </ModalContainer>
                    )}
                  </Popup>
                </NavItemContainer>
              </NavbarSmallContainer>
              {isMenuClicked && (
                <MenuContainer
                  smallNavMenuContainerBgColor={smallNavMenuContainerBgColor}
                >
                  <ListItem>
                    <Link
                      to="/"
                      style={{
                        textDecoration: 'none',
                        color: `${smallNavMenuContainerTextColor}`,
                      }}
                    >
                      Home
                    </Link>
                  </ListItem>
                  <ListItem>
                    <Link
                      to="/trending"
                      style={{
                        textDecoration: 'none',
                        color: `${smallNavMenuContainerTextColor}`,
                      }}
                    >
                      Trending
                    </Link>
                  </ListItem>
                  <ListItem>
                    <Link
                      to="/gaming"
                      style={{
                        textDecoration: 'none',
                        color: `${smallNavMenuContainerTextColor}`,
                      }}
                    >
                      Gaming
                    </Link>
                  </ListItem>
                  <ListItem>
                    <Link
                      to="/saved-videos"
                      style={{
                        textDecoration: 'none',
                        color: `${smallNavMenuContainerTextColor}`,
                      }}
                    >
                      Saved Videos
                    </Link>
                  </ListItem>
                </MenuContainer>
              )}
              <NavbarLargeContainer bgColor={bgColor}>
                <NavLogo src={navLogo} />
                <NavItemContainer>
                  <NavButton onClick={onChangeTheme} data-testid="theme">
                    {isDarkTheme ? (
                      <BsBrightnessHigh size={20} color="#ffffff" />
                    ) : (
                      <FaMoon size={20} />
                    )}
                  </NavButton>
                  <ProfileImage
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                    alt="profile"
                  />
                  <Popup
                    modal
                    trigger={
                      <Logoutbtn logoutBtnColor={logoutBtnColor}>
                        Logout
                      </Logoutbtn>
                    }
                  >
                    {close => (
                      <ModalContainer modalBgColor={modalBgColor}>
                        <ModalDescription modalText={modalText}>
                          Are you sure, you want to logout?
                        </ModalDescription>
                        <ButtonContainer>
                          <CloseBtn
                            type="button"
                            data-testid="closeButton"
                            onClick={() => close()}
                          >
                            Cancel
                          </CloseBtn>
                          <ConfirmBtn
                            type="button"
                            onClick={this.onClicklogout}
                          >
                            Confirm
                          </ConfirmBtn>
                        </ButtonContainer>
                      </ModalContainer>
                    )}
                  </Popup>
                </NavItemContainer>
              </NavbarLargeContainer>
            </>
          )
        }}
      </ThemeAndVideoContext.Consumer>
    )
  }
}

export default withRouter(Navbar)
