import { defineClientConfig } from 'vuepress/client'


// additonal fonts
import '@/styles/fonts.css'


// example. so far unused
// import something from somthing

// import oruga, will not work otherwise.
// oruga >= 0.14.0: component plugins (incl. their programmatic interfaces,
// e.g. useOruga().notification) have to be registered explicitly now
import { createOruga, OrugaComponentPlugins } from "@oruga-ui/oruga-next";
// import Oruga theme styling
// minimal or full ...
// import '@oruga-ui/theme-oruga/dist/oruga.css'
// import '@oruga-ui/theme-oruga/dist/oruga-full.min.css'
// theme 0.3.0 changes to oruga.min.css
// theme-oruga >= 0.10.0 changes to style.css
import '@oruga-ui/theme-oruga/style.css'

// oruga customization  see 
// https://oruga-ui.com/documentation/themes
import "@/styles/oruga-override.css"

import Layout from '@/theme/layouts/Layout.vue'
import NotFound from '@/theme/layouts/NotFound.vue'


// fontawesome
// see also https://fontawesome.com/docs/web/use-with/vue/style
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

// most icons needed for oruga ...
import {
  faCheck,
  faCheckCircle,
  faInfoCircle,
  faExclamationTriangle,
  faExclamationCircle,
  faArrowUp,
  faAngleRight,
  faAngleLeft,
  faAngleDown,
  faEye,
  faUser,
  faTimes,
  faEyeSlash,
  faChevronLeft,
  faChevronRight,
  faCaretDown,
  faCaretUp,
  faUserSecret,
  faGear,
  faSpinner,
  faRotate,
  faArrowsRotate,
  faPause,
  faPlay,
  faCalendarDays as faSolidCal,
  faUpload,
} from "@fortawesome/free-solid-svg-icons";

import { faCalendarDays as faRegularCal} from '@fortawesome/free-regular-svg-icons'
import { faFontAwesome, faGithub, faTwitter, faLinkedin, faLinux  } from '@fortawesome/free-brands-svg-icons'


library.add(faCheck,
  faCheckCircle,
  faInfoCircle,
  faExclamationTriangle,
  faExclamationCircle,
  faArrowUp,
  faAngleRight,
  faAngleLeft,
  faAngleDown,
  faEye,
  faUser,
  faTimes,
  faEyeSlash,
  faCaretDown,
  faChevronLeft,
  faChevronRight,
  faCaretUp,
  faUserSecret,
  faSolidCal,
  faRegularCal,
  faGear,
  faSpinner,
  faRotate,
  faArrowsRotate,
  faPause,
  faPlay,
  faFontAwesome,
  faGithub,
  faTwitter,
  faLinkedin,
  faLinux,
  faUpload,
)


// if using formkit

import { plugin as formPlugin } from '@formkit/vue'
import { defaultConfig as formConfig } from '@formkit/vue'
import formCfg from './formConfig.js'
// see https://formkit.com/essentials/internationalization
// for changing formkit locales
console.log(formCfg)

export default defineClientConfig({
  enhance({ app, router, siteData }) {
    //app.use(somthing, {someOptions})
    // ...

    // fontawesome. this name must also be used for oruga
    app.component('font-awesome-icon', FontAwesomeIcon)

    // oruga
    // also set icons here
    app.use(createOruga(
      {
        iconPack:"fas",
        iconComponent:"font-awesome-icon",
      },
      OrugaComponentPlugins
    ))

    // formkit
    app.use(formPlugin, formConfig(formCfg))

  },
  setup() {},
  rootComponents: [],
  layouts: {
    Layout,
    NotFound,

  },
})

