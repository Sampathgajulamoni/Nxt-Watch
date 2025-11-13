import styled from 'styled-components'

export const NavbarSmallContainer = styled.nav`
display:flex;
align-items:center;
padding:20px 10px;
background-color:${props => props.bgColor}
background-color:orange;
justify-content:space-around;
@media (min-width:576px){
  justify-content:space-between;
}
@media (min-width:768px){
  display:none;
}
`

export const NavLogo = styled.img`
  height: 70px;
  width: 120px;
`

export const NavItemContainer = styled.div`
  display: flex;
  align-items: center;
`

export const NavButton = styled.button`
  background-color: transparent;
  outline: none;
  cursor: pointer;
  border: 0px;
`

export const ModalContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 150px;
  width: 250px;
  background-color: ${props => props.modalBgColor};
  border-radius: 10px;
  padding: 20px;
`

export const ButtonContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-bettween;
`

export const ModalDescription = styled.p`
  color: ${props => props.modalText};
  font-size: 14px;
  font-family: Roboto;
`

export const CloseBtn = styled.button`
  background-color: transparent;
  padding: 12px 12px;
  outline: none;
  cursor: pointer;
  border-radius: 4px;
  border: 1px solid #909090;
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: bold;
  color: #909090;
`

export const ConfirmBtn = styled.button`
  background-color: #3b82f6;
  padding: 12px 12px;
  outline: none;
  cursor: pointer;
  border-radius: 4px;
  border: 1px solid #3b82f6;
  font-family: Roboto;
  font-size: 16px;
  font-weight: bold;
  color: white;
  margin-left: 14px;
`

export const MenuContainer = styled.ul`
list-style-type:none;
padding-left:10px
background:${props => props.smallNavMenuContainerBgColor}


`

export const ListItem = styled.li`
  color: black;
  padding-bottom: 5px;
`

export const NavbarLargeContainer = styled.div`
  display: flex;
  align-items: center;
  background-color: ${props => props.bgColor};
  padding: 20px;
  justify-content: space-between;
  @media (max-width: 767px) {
    display: none;
  }
`
export const ProfileImage = styled.img`
  width: 40px;
  height: 40px;
  margin: 0px 10px;
`

export const Logoutbtn = styled.button`
  background-color: transparent;
  border: 2px solid ${props => props.logoutBtnColor};
  color: ${props => props.logoutBtnColor};
  border-radius: 6px;
  cursor: pointer;
  outline: none;
  padding: 12px 12px;
  font-size: 21px;
  font-weight: 700;
  font-family: Roboto;
`
