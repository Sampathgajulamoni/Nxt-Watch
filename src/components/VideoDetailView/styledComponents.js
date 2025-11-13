import styled from 'styled-components'

export const ViedoplayerMainContainer = styled.div`
  display: flex;
  width: 100%;
`

export const ViedoViewContainer = styled.div`
  background-color: ${props => props.bgColor};
  width: 100%;
  height: 100vh;
  overflow-y: auto;
`

export const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
`
