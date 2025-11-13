import React from 'react'

const ThemeAndVideoContext = React.createContext({
  isDarkTheme: false,
  savedVideos: [],
  activeTab: 'Home',
  toggleTheme: () => {},
  changetab: () => {},
  addVideo: () => {},
})

export default ThemeAndVideoContext
