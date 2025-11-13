import styled from 'styled-components'

export const GamingItem = styled.li`
  background: none;
  display: flex;
  flex-direction: column;
  width: 100%;
  margin: 10px 0px;
  @media screen and (min-width: 768px) {
    width: 250px;
    margin-left: 20px;
  }
`
export const GamingThumail = styled.img`
  width: 100%;
  height: 300px;
  @media screen and (min-width: 768px) {
    width: 250px;
  }
`
export const GamingContent = styled.div`
  display: flex;
  flex-direction: column;
  padding: 10px 0px;
`
export const GamingTitle = styled.p`
  color: ${props => props.titleColor};
  font-size: 18px;
  font-family: 'Roboto';
  font-weight: 700;
`
export const GamingCount = styled.p`
  color: ${props => props.textColor};
  font-size: 14px;
  font-family: 'Roboto';
  margin: 0px;
`
