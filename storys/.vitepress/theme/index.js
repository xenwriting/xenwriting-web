import DefaultTheme from 'vitepress/theme'
import "@catppuccin/vitepress/theme/mocha/mauve.css";
import AnomalyClassBar from './components/AnomalyClassBar.vue'
import './styling/anomaly-class-bar.css'
import './styling/blockquote.css'

export default {
  ...DefaultTheme,
  enhanceApp({ app }) {
    app.component('AnomalyClassBar', AnomalyClassBar)
  }
}
