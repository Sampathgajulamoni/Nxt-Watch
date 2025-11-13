import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'

import {
  Logincontainer,
  FormContainer,
  FormLogo,
  InputContainer,
  LabelContainer,
  InputFormElement,
  CheckboxContainer,
  InputCheckbox,
  Checkboxlabel,
  FormButton,
  LogginError,
} from './styledComponents'

class Login extends Component {
  state = {
    username: '',
    password: '',
    ShowPassword: false,
    ShowSubmitError: false,
    errorMsg: '',
  }

  OnChangeuserInput = event => {
    this.setState({username: event.target.value})
  }

  OnChangePasswordInput = event => {
    this.setState({password: event.target.value})
  }

  OnChangeCheckData = () => {
    this.setState(prevState => ({
      ShowPassword: !prevState.ShowPassword,
    }))
  }

  onSubmitSucess = jwtToken => {
    console.log(jwtToken)
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    const {history} = this.props
    history.replace('/')
  }

  onSubmitError = errorMsg => {
    this.setState({ShowSubmitError: true, errorMsg})
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const LoginUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(LoginUrl, options)
    console.log(response)
    const data = await response.json()
    console.log(data)

    if (response.ok === true) {
      this.onSubmitSucess(data.jwt_token)
    } else {
      this.onSubmitError(data.error_msg)
    }
  }

  render() {
    const {
      username,
      password,
      ShowPassword,
      ShowSubmitError,
      errorMsg,
    } = this.state

    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    const inputType = ShowPassword ? 'text' : 'password'

    return (
      <ThemeAndVideoContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          const bgColor = isDarkTheme ? '#212121' : '#f9f9f9'
          const formbgColor = isDarkTheme ? '#0f0f0f' : '#ffffff'
          const formLogo = isDarkTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
          const labelColor = isDarkTheme ? '#ffffff' : '#64748b'
          const showpasswordText = isDarkTheme ? '#ffffff' : '#1e293b'
          const shadow = isDarkTheme ? null : `10px 10px 10px 10px #f1f1f1`

          return (
            <>
              <Logincontainer bgColor={bgColor}>
                <FormContainer
                  onSubmit={this.onSubmitForm}
                  formbgColor={formbgColor}
                  formshadow={shadow}
                >
                  <FormLogo src={formLogo} alt="website logo" />
                  <InputContainer>
                    <LabelContainer htmlFor="username" labelColor={labelColor}>
                      USERNAME
                    </LabelContainer>
                    <InputFormElement
                      id="username"
                      type="text"
                      value={username}
                      onChange={this.OnChangeuserInput}
                    />
                    <LabelContainer htmlFor="password" labelColor={labelColor}>
                      PASSWORD
                    </LabelContainer>
                    <InputFormElement
                      id="password"
                      type={inputType}
                      value={password}
                      onChange={this.OnChangePasswordInput}
                    />
                    <CheckboxContainer>
                      <InputCheckbox
                        id="checkbox"
                        type="checkbox"
                        onChange={this.OnChangeCheckData}
                      />
                      <Checkboxlabel
                        htmlFor="checkbox"
                        showpasswordText={showpasswordText}
                      >
                        Show Password
                      </Checkboxlabel>
                    </CheckboxContainer>
                    <FormButton type="submit">Login</FormButton>
                  </InputContainer>
                  {ShowSubmitError && <LogginError>{errorMsg}</LogginError>}
                </FormContainer>
              </Logincontainer>
            </>
          )
        }}
      </ThemeAndVideoContext.Consumer>
    )
  }
}

export default Login
