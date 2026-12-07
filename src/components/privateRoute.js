import React from 'react'
import { Route, Redirect } from 'react-router-dom'
import { withLastLocation } from 'react-router-last-location'
import { store } from 'core'
import { Loading } from 'formula_one'

class PrivateRoute extends React.Component {
  state = {
    isAuthenticated: 'checking'
  }

  componentDidMount() {
    this.getInfo()
    this.unsubscribe = store.subscribe(() => this.getInfo())
  }

  componentWillUnmount() {
    if (this.unsubscribe) this.unsubscribe()
  }

  getInfo() {
    const isAuthenticated = store.getState().user.isAuthenticated
    if (isAuthenticated !== this.state.isAuthenticated) {
      this.setState({ isAuthenticated })
    }
  }

  render() {
    const {
      history,
      component: C,
      props: cProps,
      ...rest
    } = this.props
    const { isAuthenticated } = this.state

    if (isAuthenticated === 'checking') {
      return <Loading />
    }

    return (
      <Route
        {...rest}
        render={props =>
          isAuthenticated ? (
            <C {...props} {...cProps} />
          ) : (
            <Redirect
              to={`/auth/login?next=${history.location.pathname}${history.location.search}`}
            />
          )
        }
      />
    )
  }
}

export default withLastLocation(PrivateRoute)
