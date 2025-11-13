import styled from 'styled-components'

export const Logincontainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  min-height: 100vh;
  background-color: ${props => props.bgColor};
`

export const FormContainer = styled.form`
  width: 280px;
  height: 370px;
  padding: 12px 20px;
  background-color: ${props => props.formbgColor};
  box-shadow: ${props => props.formshadow};
  border: none;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  @media (min-width: 576px) {
    width: 380px;
    height: 400px;
  }
`
export const FormLogo = styled.img`
  width: 120px;
  align-self: center;
  margin: 20px;
`
export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 95%;
`
export const LabelContainer = styled.label`
  font-size: 16px;
  font-weight: 600;
  padding: 10px 0px;
  color: ${props => props.labelColor};
`
export const InputFormElement = styled.input`
  width: 100%;
  height: 35px;
  margin-top: 7px;
  border: 2px solid #cccccc;
  padding-left: 15px;
  font-family: 'Roboto';
  font-size: 15px;
  border-radius: 3px;
  outline: none;
  color: #64748b;
  background: transparent;
`
export const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
  margin: 10px 0px;
`
export const InputCheckbox = styled.input`
  height: 16px;
  width: 16px;
  margin-right: 10px;
  cursor: pointer;
`
export const Checkboxlabel = styled.label`
  font-size: 16px;
  font-weight: 700px;
  color: ${props => props.showpasswordText};
`
export const FormButton = styled.button`
  border-radius: 4px;
  color: #ffffff;
  background-color: #3b82f6;
  outline: none;
  cursor: pointer;
  width: 100%;
  padding: 10px 12px;
  border: none;
`

export const LogginError = styled.p`
  color: ff0000;
  font-size: 21px;
  font-family: 'Roboto';
`
