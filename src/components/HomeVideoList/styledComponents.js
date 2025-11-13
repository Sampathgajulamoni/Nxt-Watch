import styled from 'styled-components'

export const ViedoCardList = styled.ul`
  list-style-type: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  padding: 10px 12px 10px 12px;
  margin: 0px;
`
export const NovideoView = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: none;
  margin-top: 20px;
  margin-bottom: 20px;
`

export const Novideoimg = styled.img`
  width: 400px;
`

export const Novideopara = styled.p`
  font-size: 24px;
  font-weight: bold;
  color: ${props => props.textcolor};
  margin: 12px 0px;
`

export const RetryBtn = styled.button`
  color: #ffffff;
  padding: 10px 10px 10px 10px;
  border-radius: 4px;
  font-size: 21px;
  font-family: Roboto;
  cursor: pointer;
  outline: none;
  border: none;
  background-color: #4f46e5;
`

export const NovideoHeading = styled.h1`
  font-size: 25px;
  font-family: Roboto;
  font-weight: bold;
  margin-bottom: 0px;
`
