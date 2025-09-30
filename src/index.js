import React from 'react'
import ReactDOM from 'react-dom'
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect,
} from 'react-router-dom'

import './style.css'
import TermsOfService from './views/terms-of-service'
import REFUNDPOLICY from './views/refund-policy'
import DELIVERYPOLICY from './views/delivery-policy'
import PRIVACYPOLICY from './views/privacy-policy'
import Support from './views/support'
import Home from './views/home'
import Status from './views/status'
import NotFound from './views/not-found'

const App = () => {
  return (
    <Router>
      <Switch>
        <Route component={TermsOfService} exact path="/terms-of-service" />
        <Route component={REFUNDPOLICY} exact path="/refund-policy" />
        <Route component={DELIVERYPOLICY} exact path="/delivery-policy" />
        <Route component={PRIVACYPOLICY} exact path="/privacy-policy" />
        <Route component={Support} exact path="/support" />
        <Route component={Home} exact path="/" />
        <Route component={Status} exact path="/status" />
        <Route component={NotFound} path="**" />
        <Redirect to="**" />
      </Switch>
    </Router>
  )
}

ReactDOM.render(<App />, document.getElementById('app'))
