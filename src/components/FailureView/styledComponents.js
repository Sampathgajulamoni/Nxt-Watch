import styled from 'styled-components'

export const Faliurecontainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: none;
  margin: 30px 0px;
`

export const FaliureImg = styled.img`
  width: 200px;
  height: 200px;
  @media screen and (min-width: 768px) {
    width: 350px;
  }
`

export const FaliureHeading = styled.h1`
  font-size: 21px;
  font-weight: bold;
  font-family: Roboto;
  color: ${props => props.failTextColor};
`

export const FailureParagraph = styled.p`
  font-size: 16px;
  font-family: Roboto;
  color: ${props => props.tryTextColor};
`

export const tryTextColor = styled.p`
  color: ${props => props.tryTextColor};
  font-size: 16px;
  font-family: Roboto;
`

export const FaliureButton = styled.button`
  border: none;
  width: 100px;
  height: 40px;
  background-color: #4f46e5;
  border-radius: 3px;
  color: #ffffff;
  padding-left: 10px;
  padding-right: 10px;
  padding-top: 5px;
  padding-bottom: 5px;
  font-family: Roboto;
  font-size: 15px;
`
